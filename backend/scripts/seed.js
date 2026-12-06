require('dotenv').config();
const bcrypt = require('bcryptjs');
const UserModel = require('../models/UserModel');

async function seed() {
  const adminEmail = 'admin@goodfind.local';
  if (!UserModel.findByEmail(adminEmail)) {
    const hash = await bcrypt.hash('AdminPass123!', 12);
    UserModel.createStaff({
      role: 'admin',
      firstName: 'Goodfind',
      lastName: 'Administrator',
      email: adminEmail,
      passwordHash: hash
    });
    console.log('Seeded admin -> admin@goodfind.local / AdminPass123!');
  }

  const empEmail = 'employee@goodfind.local';
  if (!UserModel.findByEmail(empEmail)) {
    const hash = await bcrypt.hash('EmployeePass123!', 12);
    UserModel.createStaff({
      role: 'employee',
      employeeId: 'EMP-1001',
      firstName: 'Alex',
      lastName: 'Morgan',
      email: empEmail,
      passwordHash: hash
    });
    console.log('Seeded employee -> EMP-1001 / employee@goodfind.local / EmployeePass123!');
  }
}

seed().then(() => process.exit(0));