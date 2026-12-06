const db = require('../db/database');

const MAX_FAILED_ATTEMPTS = 5;
const LOCK_MINUTES = 15;

const UserModel = {
  findById(id) {
    return db.prepare('SELECT * FROM users WHERE id = ?').get(id);
  },

  findByEmail(email) {
    return db.prepare('SELECT * FROM users WHERE lower(email) = lower(?)').get(email.trim());
  },

  findEmployeeByCredentials(employeeId, email) {
    return db
      .prepare(
        `SELECT * FROM users
         WHERE role = 'employee'
           AND lower(employee_id) = lower(?)
           AND lower(email) = lower(?)`
      )
      .get(employeeId.trim(), email.trim());
  },

  createCustomer({ firstName, lastName, email, phoneNumber, address, passwordHash }) {
    const stmt = db.prepare(`
      INSERT INTO users (
        role, first_name, last_name, email, phone_number, address, password_hash, email_verified
      ) VALUES ('customer', ?, ?, lower(?), ?, ?, ?, 0)
    `);
    const info = stmt.run(
      firstName.trim(),
      lastName.trim(),
      email.trim(),
      phoneNumber.trim(),
      address.trim(),
      passwordHash
    );
    return this.findById(info.lastInsertRowid);
  },

  createStaff({
    role,
    employeeId = null,
    firstName,
    lastName,
    email,
    passwordHash,
    twoFactorEnabled = 0,
    twoFactorSecret = null
  }) {
    const stmt = db.prepare(`
      INSERT INTO users (
        role, employee_id, first_name, last_name, email, password_hash,
        email_verified, is_active, two_factor_enabled, two_factor_secret
      ) VALUES (?, ?, ?, ?, lower(?), ?, 1, 1, ?, ?)
    `);
    const info = stmt.run(
      role,
      employeeId,
      firstName,
      lastName,
      email,
      passwordHash,
      twoFactorEnabled,
      twoFactorSecret
    );
    return this.findById(info.lastInsertRowid);
  },

  isLocked(user) {
    if (!user?.locked_until) return false;
    return new Date(user.locked_until).getTime() > Date.now();
  },

  recordFailedLogin(userId) {
    const user = this.findById(userId);
    if (!user) return;
    const attempts = (user.failed_login_attempts || 0) + 1;
    const lockedUntil =
      attempts >= MAX_FAILED_ATTEMPTS
        ? new Date(Date.now() + LOCK_MINUTES * 60 * 1000).toISOString()
        : null;

    db.prepare(`
      UPDATE users
      SET failed_login_attempts = ?,
          locked_until = COALESCE(?, locked_until),
          updated_at = datetime('now')
      WHERE id = ?
    `).run(attempts, lockedUntil, userId);
  },

  recordSuccessfulLogin(userId) {
    db.prepare(`
      UPDATE users
      SET failed_login_attempts = 0,
          locked_until = NULL,
          last_login_at = datetime('now'),
          updated_at = datetime('now')
      WHERE id = ?
    `).run(userId);
  },

  markEmailVerified(userId) {
    db.prepare(`
      UPDATE users
      SET email_verified = 1,
          updated_at = datetime('now')
      WHERE id = ?
    `).run(userId);
  },

  updatePassword(userId, passwordHash) {
    db.prepare(`
      UPDATE users
      SET password_hash = ?,
          token_version = token_version + 1,
          failed_login_attempts = 0,
          locked_until = NULL,
          updated_at = datetime('now')
      WHERE id = ?
    `).run(passwordHash, userId);
  },

  setTwoFactor(userId, secret, enabled) {
    db.prepare(`
      UPDATE users
      SET two_factor_secret = ?,
          two_factor_enabled = ?,
          updated_at = datetime('now')
      WHERE id = ?
    `).run(secret, enabled ? 1 : 0, userId);
  },

  toSafeProfile(user) {
    if (!user) return null;
    return {
      id: user.id,
      role: user.role,
      employeeId: user.employee_id || null,
      firstName: user.first_name,
      lastName: user.last_name,
      email: user.email,
      phoneNumber: user.phone_number || null,
      address: user.address || null,
      emailVerified: Boolean(user.email_verified),
      twoFactorEnabled: Boolean(user.two_factor_enabled)
    };
  }
};

module.exports = UserModel;