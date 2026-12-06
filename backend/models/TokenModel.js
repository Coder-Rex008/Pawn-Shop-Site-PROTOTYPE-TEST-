const db = require('../db/database');

const TokenModel = {
  createRefreshToken({ userId, tokenHash, rememberMe, userAgent, ipAddress, expiresAt }) {
    db.prepare(`
      INSERT INTO refresh_tokens (user_id, token_hash, remember_me, user_agent, ip_address, expires_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(userId, tokenHash, rememberMe ? 1 : 0, userAgent || null, ipAddress || null, expiresAt);
  },

  findValidRefreshToken(tokenHash) {
    return db.prepare(`
      SELECT * FROM refresh_tokens
      WHERE token_hash = ?
        AND revoked_at IS NULL
        AND datetime(expires_at) > datetime('now')
    `).get(tokenHash);
  },

  revokeRefreshToken(tokenHash) {
    db.prepare(`
      UPDATE refresh_tokens SET revoked_at = datetime('now')
      WHERE token_hash = ? AND revoked_at IS NULL
    `).run(tokenHash);
  },

  revokeAllUserRefreshTokens(userId) {
    db.prepare(`
      UPDATE refresh_tokens SET revoked_at = datetime('now')
      WHERE user_id = ? AND revoked_at IS NULL
    `).run(userId);
  },

  createEmailVerificationToken(userId, tokenHash, expiresAt) {
    db.prepare(`
      UPDATE email_verification_tokens SET used_at = datetime('now')
      WHERE user_id = ? AND used_at IS NULL
    `).run(userId);

    db.prepare(`
      INSERT INTO email_verification_tokens (user_id, token_hash, expires_at)
      VALUES (?, ?, ?)
    `).run(userId, tokenHash, expiresAt);
  },

  consumeEmailVerificationToken(tokenHash) {
    const row = db.prepare(`
      SELECT * FROM email_verification_tokens
      WHERE token_hash = ?
        AND used_at IS NULL
        AND datetime(expires_at) > datetime('now')
    `).get(tokenHash);

    if (!row) return null;

    db.prepare(`
      UPDATE email_verification_tokens SET used_at = datetime('now') WHERE id = ?
    `).run(row.id);

    return row;
  },

  createPasswordResetToken(userId, scope, tokenHash, expiresAt) {
    db.prepare(`
      UPDATE password_reset_tokens SET used_at = datetime('now')
      WHERE user_id = ? AND scope = ? AND used_at IS NULL
    `).run(userId, scope);

    db.prepare(`
      INSERT INTO password_reset_tokens (user_id, scope, token_hash, expires_at)
      VALUES (?, ?, ?, ?)
    `).run(userId, scope, tokenHash, expiresAt);
  },

  consumePasswordResetToken(tokenHash, scope) {
    const row = db.prepare(`
      SELECT * FROM password_reset_tokens
      WHERE token_hash = ?
        AND scope = ?
        AND used_at IS NULL
        AND datetime(expires_at) > datetime('now')
    `).get(tokenHash, scope);

    if (!row) return null;

    db.prepare(`
      UPDATE password_reset_tokens SET used_at = datetime('now') WHERE id = ?
    `).run(row.id);

    return row;
  }
};

module.exports = TokenModel;