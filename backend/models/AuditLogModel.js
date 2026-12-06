const db = require('../db/database');

const AuditLogModel = {
  log({ userId = null, email = null, role = null, event, success, req, details = null }) {
    const ipAddress = req?.ip || req?.socket?.remoteAddress || null;
    const userAgent = req?.get?.('user-agent') || null;
    db.prepare(`
      INSERT INTO auth_audit_logs (user_id, email, role, event, success, ip_address, user_agent, details)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(userId, email, role, event, success ? 1 : 0, ipAddress, userAgent, details);
  }
};

module.exports = AuditLogModel;