const nodemailer = require('nodemailer');

let transporter = null;

if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
}

async function sendMail({ to, subject, html, text }) {
  const from = process.env.SMTP_FROM || 'Goodfind <no-reply@goodfind.local>';
  if (!transporter) {
    console.info('\n--- [DEV MAIL PREVIEW] ---');
    console.info(`To: ${to}\nSubject: ${subject}\n${text}`);
    console.info('--------------------------\n');
    return;
  }
  await transporter.sendMail({ from, to, subject, html, text });
}

async function sendVerificationEmail(user, token) {
  const origin = process.env.APP_ORIGIN || 'http://localhost:4000';
  const verifyUrl = `${origin}/verify-email?token=${encodeURIComponent(token)}`;
  await sendMail({
    to: user.email,
    subject: 'Verify your Goodfind email address',
    text: `Hi ${user.first_name},\n\nVerify your Goodfind account using this link:\n${verifyUrl}\n\nThis link expires in 24 hours.`,
    html: `<p>Hi ${user.first_name},</p><p>Please verify your Goodfind account:</p><p><a href="${verifyUrl}">Verify Email</a></p><p>This link expires in 24 hours.</p>`
  });
}

async function sendPasswordResetEmail(user, token, scope) {
  const origin = process.env.APP_ORIGIN || 'http://localhost:4000';
  const resetUrl = `${origin}/reset-password?token=${encodeURIComponent(token)}&scope=${encodeURIComponent(scope)}`;
  await sendMail({
    to: user.email,
    subject: 'Goodfind Password Reset Request',
    text: `Hi ${user.first_name},\n\nReset your password using this link:\n${resetUrl}\n\nThis link expires in 30 minutes.`,
    html: `<p>Hi ${user.first_name},</p><p>Reset your password:</p><p><a href="${resetUrl}">Reset Password</a></p><p>This link expires in 30 minutes.</p>`
  });
}

module.exports = { sendVerificationEmail, sendPasswordResetEmail };