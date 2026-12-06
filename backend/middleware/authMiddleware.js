const UserModel = require('../models/UserModel');
const { verifyAccessToken } = require('../utils/crypto');

function authenticateJWT(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : null;

  if (!token) {
    return res.status(401).json({ error: 'Authentication required' });
  }

  try {
    const payload = verifyAccessToken(token);
    const user = UserModel.findById(Number(payload.sub));

    if (!user || !user.is_active || user.token_version !== payload.tv || user.role !== payload.role) {
      return res.status(401).json({ error: 'Session is no longer valid' });
    }

    req.user = user;
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required' });
    }
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Forbidden: insufficient role permissions' });
    }
    next();
  };
}

function requireVerifiedCustomer(req, res, next) {
  if (req.user?.role === 'customer' && !req.user.email_verified) {
    return res.status(403).json({
      error: 'Email verification required',
      code: 'EMAIL_NOT_VERIFIED'
    });
  }
  next();
}

module.exports = { authenticateJWT, requireRole, requireVerifiedCustomer };