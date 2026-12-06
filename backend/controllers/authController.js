const bcrypt = require('bcryptjs');
const { authenticator } = require('otplib');
const UserModel = require('../models/UserModel');
const TokenModel = require('../models/TokenModel');
const AuditLogModel = require('../models/AuditLogModel');
const {
  generateOpaqueToken,
  hashToken,
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
  signMfaChallengeToken,
  verifyMfaChallengeToken,
  safeTimingEqual
} = require('../utils/crypto');
const { sendVerificationEmail, sendPasswordResetEmail } = require('../utils/mailer');
const {
  customerRegisterSchema,
  customerLoginSchema,
  employeeLoginSchema,
  adminLoginSchema,
  resetPasswordSchema
} = require('../utils/validators');

const REFRESH_COOKIE_NAME = 'gf_refresh';
const POST_LOGIN_ROUTES = {
  customer: '/customer/dashboard',
  employee: '/employee/dashboard',
  admin: '/admin/dashboard'
};

function setRefreshCookie(res, refreshToken, rememberMe, role) {
  const maxAge =
    role === 'admin'
      ? 2 * 60 * 60 * 1000
      : rememberMe
        ? 30 * 24 * 60 * 60 * 1000
        : undefined;

  res.cookie(REFRESH_COOKIE_NAME, refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/api/auth',
    ...(maxAge ? { maxAge } : {})
  });
}

function issueSession(req, res, user, rememberMe = false) {
  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user, rememberMe);
  const expiresMs =
    user.role === 'admin'
      ? 2 * 60 * 60 * 1000
      : (rememberMe ? 30 : 1) * 24 * 60 * 60 * 1000;

  TokenModel.createRefreshToken({
    userId: user.id,
    tokenHash: hashToken(refreshToken),
    rememberMe,
    userAgent: req.get('user-agent'),
    ipAddress: req.ip,
    expiresAt: new Date(Date.now() + expiresMs).toISOString()
  });

  setRefreshCookie(res, refreshToken, rememberMe, user.role);

  return {
    accessToken,
    user: UserModel.toSafeProfile(user),
    redirectTo: POST_LOGIN_ROUTES[user.role]
  };
}

async function registerCustomer(req, res) {
  const parsed = customerRegisterSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message, issues: parsed.error.issues });
  }

  const { firstName, lastName, email, phoneNumber, address, password } = parsed.data;
  const existing = UserModel.findByEmail(email);
  if (existing) {
    return res.status(409).json({ error: 'An account with this email already exists' });
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = UserModel.createCustomer({
    firstName,
    lastName,
    email,
    phoneNumber,
    address,
    passwordHash
  });

  const rawToken = generateOpaqueToken(32);
  TokenModel.createEmailVerificationToken(
    user.id,
    hashToken(rawToken),
    new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
  );

  await sendVerificationEmail(user, rawToken);
  AuditLogModel.log({
    userId: user.id,
    email: user.email,
    role: 'customer',
    event: 'customer_register',
    success: true,
    req
  });

  return res.status(201).json({
    message: 'Account created. Please verify your email before signing in.',
    email: user.email
  });
}

async function verifyCustomerEmail(req, res) {
  const token = String(req.body?.token || req.query?.token || '').trim();
  if (!token) return res.status(400).json({ error: 'Verification token is required' });

  const row = TokenModel.consumeEmailVerificationToken(hashToken(token));
  if (!row) {
    return res.status(400).json({ error: 'Verification link is invalid or has expired' });
  }

  UserModel.markEmailVerified(row.user_id);
  AuditLogModel.log({ userId: row.user_id, role: 'customer', event: 'email_verified', success: true, req });

  return res.json({ message: 'Email verified successfully. You may now sign in.' });
}

async function resendVerification(req, res) {
  const email = String(req.body?.email || '').trim();
  const user = email ? UserModel.findByEmail(email) : null;

  if (user && user.role === 'customer' && !user.email_verified) {
    const rawToken = generateOpaqueToken(32);
    TokenModel.createEmailVerificationToken(
      user.id,
      hashToken(rawToken),
      new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
    );
    await sendVerificationEmail(user, rawToken);
  }

  return res.json({
    message: 'If an unverified account exists for that email, a verification link has been sent.'
  });
}

async function loginCustomer(req, res) {
  const parsed = customerLoginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }

  const { email, password, rememberMe } = parsed.data;
  const user = UserModel.findByEmail(email);

  if (!user || user.role !== 'customer') {
    AuditLogModel.log({ email, role: 'customer', event: 'customer_login', success: false, req, details: 'invalid_user' });
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  if (UserModel.isLocked(user)) {
    return res.status(423).json({ error: 'Account temporarily locked due to failed login attempts.' });
  }

  const passwordValid = await bcrypt.compare(password, user.password_hash);
  if (!passwordValid) {
    UserModel.recordFailedLogin(user.id);
    AuditLogModel.log({ userId: user.id, email, role: 'customer', event: 'customer_login', success: false, req, details: 'bad_password' });
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  if (!user.email_verified) {
    return res.status(403).json({
      error: 'Please verify your email address before signing in.',
      code: 'EMAIL_NOT_VERIFIED'
    });
  }

  UserModel.recordSuccessfulLogin(user.id);
  AuditLogModel.log({ userId: user.id, email: user.email, role: 'customer', event: 'customer_login', success: true, req });

  return res.json(issueSession(req, res, user, rememberMe));
}

async function forgotCustomerPassword(req, res) {
  const email = String(req.body?.email || '').trim();
  const user = email ? UserModel.findByEmail(email) : null;

  if (user && user.role === 'customer' && user.is_active) {
    const rawToken = generateOpaqueToken(32);
    TokenModel.createPasswordResetToken(
      user.id,
      'customer',
      hashToken(rawToken),
      new Date(Date.now() + 30 * 60 * 1000).toISOString()
    );
    await sendPasswordResetEmail(user, rawToken, 'customer');
  }

  return res.json({
    message: 'If a matching customer account exists, a password reset link has been sent.'
  });
}

async function resetPassword(req, res) {
  const parsed = resetPasswordSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }

  const { token, scope, password } = parsed.data;
  const row = TokenModel.consumePasswordResetToken(hashToken(token), scope);
  if (!row) {
    return res.status(400).json({ error: 'Reset token is invalid or has expired' });
  }

  const passwordHash = await bcrypt.hash(password, 12);
  UserModel.updatePassword(row.user_id, passwordHash);
  TokenModel.revokeAllUserRefreshTokens(row.user_id);

  AuditLogModel.log({ userId: row.user_id, role: scope, event: 'password_reset', success: true, req });
  return res.json({ message: 'Password updated successfully. You may now sign in.' });
}

async function loginEmployee(req, res) {
  const parsed = employeeLoginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }

  const { employeeId, email, password, totpCode } = parsed.data;
  const user = UserModel.findEmployeeByCredentials(employeeId, email);

  if (!user || user.role !== 'employee' || !user.is_active) {
    AuditLogModel.log({ email, role: 'employee', event: 'employee_login', success: false, req, details: 'role_or_id_mismatch' });
    return res.status(401).json({ error: 'Invalid employee credentials or unauthorized role' });
  }

  if (UserModel.isLocked(user)) {
    return res.status(423).json({ error: 'Employee account temporarily locked. Contact an administrator.' });
  }

  const passwordValid = await bcrypt.compare(password, user.password_hash);
  if (!passwordValid) {
    UserModel.recordFailedLogin(user.id);
    AuditLogModel.log({ userId: user.id, email, role: 'employee', event: 'employee_login', success: false, req, details: 'bad_password' });
    return res.status(401).json({ error: 'Invalid employee credentials' });
  }

  if (user.two_factor_enabled) {
    if (!totpCode) {
      return res.status(200).json({
        requiresTwoFactor: true,
        challengeToken: signMfaChallengeToken(user),
        message: 'Two-factor authentication code required'
      });
    }
    const validTotp = authenticator.verify({ token: totpCode, secret: user.two_factor_secret });
    if (!validTotp) {
      AuditLogModel.log({ userId: user.id, email, role: 'employee', event: 'employee_2fa', success: false, req });
      return res.status(401).json({ error: 'Invalid two-factor authentication code' });
    }
  }

  UserModel.recordSuccessfulLogin(user.id);
  AuditLogModel.log({ userId: user.id, email: user.email, role: 'employee', event: 'employee_login', success: true, req });

  return res.json(issueSession(req, res, user, false));
}

async function verifyEmployeeTwoFactor(req, res) {
  const { challengeToken, totpCode } = req.body || {};
  if (!challengeToken || !totpCode) {
    return res.status(400).json({ error: 'Challenge token and 2FA code are required' });
  }

  try {
    const payload = verifyMfaChallengeToken(challengeToken);
    const user = UserModel.findById(Number(payload.sub));
    if (!user || user.role !== 'employee' || !user.is_active || !user.two_factor_enabled) {
      return res.status(401).json({ error: 'Invalid MFA challenge' });
    }

    const validTotp = authenticator.verify({ token: String(totpCode).trim(), secret: user.two_factor_secret });
    if (!validTotp) {
      AuditLogModel.log({ userId: user.id, email: user.email, role: 'employee', event: 'employee_2fa', success: false, req });
      return res.status(401).json({ error: 'Invalid 2FA code' });
    }

    UserModel.recordSuccessfulLogin(user.id);
    AuditLogModel.log({ userId: user.id, email: user.email, role: 'employee', event: 'employee_login_2fa', success: true, req });
    return res.json(issueSession(req, res, user, false));
  } catch {
    return res.status(401).json({ error: 'MFA challenge expired or invalid' });
  }
}

async function setupEmployeeTwoFactor(req, res) {
  const secret = authenticator.generateSecret();
  const otpauthUrl = authenticator.keyuri(req.user.email, 'Goodfind Employee', secret);
  UserModel.setTwoFactor(req.user.id, secret, false);
  return res.json({ secret, otpauthUrl });
}

async function enableEmployeeTwoFactor(req, res) {
  const code = String(req.body?.totpCode || '').trim();
  const user = UserModel.findById(req.user.id);
  if (!user.two_factor_secret) {
    return res.status(400).json({ error: '2FA setup has not been initialized' });
  }
  if (!authenticator.verify({ token: code, secret: user.two_factor_secret })) {
    return res.status(400).json({ error: 'Invalid verification code' });
  }
  UserModel.setTwoFactor(user.id, user.two_factor_secret, true);
  return res.json({ message: 'Two-factor authentication enabled', twoFactorEnabled: true });
}

async function forgotEmployeePassword(req, res) {
  const employeeId = String(req.body?.employeeId || '').trim();
  const email = String(req.body?.email || '').trim();
  const user = employeeId && email ? UserModel.findEmployeeByCredentials(employeeId, email) : null;

  if (user && user.is_active) {
    const rawToken = generateOpaqueToken(32);
    TokenModel.createPasswordResetToken(
      user.id,
      'employee',
      hashToken(rawToken),
      new Date(Date.now() + 30 * 60 * 1000).toISOString()
    );
    await sendPasswordResetEmail(user, rawToken, 'employee');
  }

  return res.json({
    message: 'If the Employee ID and Email match an active employee record, reset instructions have been sent.'
  });
}

async function loginAdmin(req, res) {
  const parsed = adminLoginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }

  const allowlistRaw = (process.env.ADMIN_IP_ALLOWLIST || '').trim();
  if (allowlistRaw) {
    const allowedIps = allowlistRaw.split(',').map((ip) => ip.trim()).filter(Boolean);
    if (!allowedIps.includes(req.ip)) {
      AuditLogModel.log({ email: parsed.data.email, role: 'admin', event: 'admin_ip_blocked', success: false, req });
      return res.status(403).json({ error: 'Admin access denied from this network address' });
    }
  }

  const { email, password, securityCode } = parsed.data;
  const user = UserModel.findByEmail(email);

  if (!user || user.role !== 'admin' || !user.is_active) {
    AuditLogModel.log({ email, role: 'admin', event: 'admin_login', success: false, req, details: 'not_admin' });
    return res.status(403).json({ error: 'Administrator authentication failed' });
  }

  if (UserModel.isLocked(user)) {
    return res.status(423).json({ error: 'Administrator account locked due to repeated failures.' });
  }

  const passwordValid = await bcrypt.compare(password, user.password_hash);
  if (!passwordValid) {
    UserModel.recordFailedLogin(user.id);
    AuditLogModel.log({ userId: user.id, email, role: 'admin', event: 'admin_login', success: false, req, details: 'bad_password' });
    return res.status(403).json({ error: 'Administrator authentication failed' });
  }

  let secondaryValid = false;
  if (user.two_factor_enabled && user.two_factor_secret) {
    secondaryValid = authenticator.verify({ token: securityCode, secret: user.two_factor_secret });
  } else if (process.env.ADMIN_SECURITY_KEY) {
    secondaryValid = safeTimingEqual(securityCode, process.env.ADMIN_SECURITY_KEY);
  }

  if (!secondaryValid) {
    UserModel.recordFailedLogin(user.id);
    AuditLogModel.log({ userId: user.id, email, role: 'admin', event: 'admin_login', success: false, req, details: 'bad_security_code' });
    return res.status(403).json({ error: 'Invalid administrator security verification code' });
  }

  UserModel.recordSuccessfulLogin(user.id);
  AuditLogModel.log({ userId: user.id, email: user.email, role: 'admin', event: 'admin_login', success: true, req });

  return res.json(issueSession(req, res, user, false));
}

async function refreshSession(req, res) {
  const rawRefresh = req.cookies?.[REFRESH_COOKIE_NAME];
  if (!rawRefresh) {
    return res.status(401).json({ error: 'No refresh session' });
  }

  try {
    const payload = verifyRefreshToken(rawRefresh);
    const tokenHash = hashToken(rawRefresh);
    const stored = TokenModel.findValidRefreshToken(tokenHash);
    if (!stored) {
      return res.status(401).json({ error: 'Refresh token revoked or expired' });
    }

    const user = UserModel.findById(Number(payload.sub));
    if (!user || !user.is_active || user.token_version !== payload.tv) {
      TokenModel.revokeRefreshToken(tokenHash);
      return res.status(401).json({ error: 'Session invalidated' });
    }

    TokenModel.revokeRefreshToken(tokenHash);
    return res.json(issueSession(req, res, user, Boolean(stored.remember_me)));
  } catch {
    return res.status(401).json({ error: 'Invalid refresh token' });
  }
}

async function logout(req, res) {
  const rawRefresh = req.cookies?.[REFRESH_COOKIE_NAME];
  if (rawRefresh) {
    TokenModel.revokeRefreshToken(hashToken(rawRefresh));
  }
  res.clearCookie(REFRESH_COOKIE_NAME, { path: '/api/auth' });
  return res.json({ message: 'Signed out' });
}

async function getCurrentUser(req, res) {
  return res.json({ user: UserModel.toSafeProfile(req.user) });
}

module.exports = {
  registerCustomer,
  verifyCustomerEmail,
  resendVerification,
  loginCustomer,
  forgotCustomerPassword,
  resetPassword,
  loginEmployee,
  verifyEmployeeTwoFactor,
  setupEmployeeTwoFactor,
  enableEmployeeTwoFactor,
  forgotEmployeePassword,
  loginAdmin,
  refreshSession,
  logout,
  getCurrentUser
};