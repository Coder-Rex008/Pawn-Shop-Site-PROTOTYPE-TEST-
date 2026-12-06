const crypto = require('crypto');
const jwt = require('jsonwebtoken');

const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET || 'dev_access_secret_change_me';
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'dev_refresh_secret_change_me';
const MFA_SECRET = process.env.JWT_MFA_SECRET || 'dev_mfa_secret_change_me';
const ADMIN_SECRET = process.env.JWT_ADMIN_SECRET || 'dev_admin_secret_change_me';

function generateOpaqueToken(bytes = 32) {
  return crypto.randomBytes(bytes).toString('hex');
}

function hashToken(rawToken) {
  return crypto.createHash('sha256').update(String(rawToken)).digest('hex');
}

function signAccessToken(user) {
  const secret = user.role === 'admin' ? ADMIN_SECRET : ACCESS_SECRET;
  const expiresIn = user.role === 'admin' ? '10m' : '15m';

  return jwt.sign(
    {
      sub: String(user.id),
      role: user.role,
      tv: user.token_version,
      aud: user.role === 'admin' ? 'goodfind-admin' : 'goodfind-app'
    },
    secret,
    { expiresIn, issuer: 'goodfind-auth' }
  );
}

function verifyAccessToken(token) {
  const decoded = jwt.decode(token);
  if (!decoded || typeof decoded !== 'object') {
    throw new Error('Invalid token');
  }
  const isAdmin = decoded.role === 'admin';
  return jwt.verify(token, isAdmin ? ADMIN_SECRET : ACCESS_SECRET, {
    issuer: 'goodfind-auth',
    audience: isAdmin ? 'goodfind-admin' : 'goodfind-app'
  });
}

function signRefreshToken(user, rememberMe) {
  const expiresIn = user.role === 'admin' ? '2h' : rememberMe ? '30d' : '1d';
  return jwt.sign(
    {
      sub: String(user.id),
      role: user.role,
      tv: user.token_version,
      jti: generateOpaqueToken(16)
    },
    REFRESH_SECRET,
    { expiresIn, issuer: 'goodfind-auth' }
  );
}

function verifyRefreshToken(token) {
  return jwt.verify(token, REFRESH_SECRET, { issuer: 'goodfind-auth' });
}

function signMfaChallengeToken(user) {
  return jwt.sign(
    {
      sub: String(user.id),
      role: user.role,
      scope: 'mfa_challenge'
    },
    MFA_SECRET,
    { expiresIn: '5m', issuer: 'goodfind-auth' }
  );
}

function verifyMfaChallengeToken(token) {
  const payload = jwt.verify(token, MFA_SECRET, { issuer: 'goodfind-auth' });
  if (payload.scope !== 'mfa_challenge') throw new Error('Invalid MFA token scope');
  return payload;
}

function safeTimingEqual(a, b) {
  const bufA = Buffer.from(String(a || ''), 'utf8');
  const bufB = Buffer.from(String(b || ''), 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

module.exports = {
  generateOpaqueToken,
  hashToken,
  signAccessToken,
  verifyAccessToken,
  signRefreshToken,
  verifyRefreshToken,
  signMfaChallengeToken,
  verifyMfaChallengeToken,
  safeTimingEqual
};