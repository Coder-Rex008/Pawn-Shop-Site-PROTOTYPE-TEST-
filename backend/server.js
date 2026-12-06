require('dotenv').config();
const path = require('path');
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const cookieParser = require('cookie-parser');

require('./db/database');

const authRoutes = require('./routes/authRoutes');
const { authenticateJWT, requireRole, requireVerifiedCustomer } = require('./middleware/authMiddleware');

const app = express();
const PORT = Number(process.env.PORT || 4000);
const publicDir = path.resolve(__dirname, '../public');

app.set('trust proxy', 1);
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '100kb' }));
app.use(cookieParser());

app.use('/api/auth', authRoutes);

app.get('/api/customer/profile', authenticateJWT, requireRole('customer'), requireVerifiedCustomer, (req, res) => {
  res.json({ ok: true, customerId: req.user.id });
});

app.get('/api/employee/workspace', authenticateJWT, requireRole('employee', 'admin'), (req, res) => {
  res.json({ ok: true, employeeId: req.user.employee_id });
});

app.get('/api/admin/overview', authenticateJWT, requireRole('admin'), (req, res) => {
  res.json({ ok: true, adminId: req.user.id });
});

app.use(express.static(publicDir));
app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) return res.status(404).json({ error: 'API route not found' });
  res.sendFile(path.join(publicDir, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Goodfind server running at http://localhost:${PORT}`);
});