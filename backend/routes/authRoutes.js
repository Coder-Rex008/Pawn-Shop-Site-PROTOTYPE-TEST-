const express = require('express');
const controller = require('../controllers/authController');
const { authenticateJWT, requireRole } = require('../middleware/authMiddleware');
const { authLimiter, strictAdminLimiter, recoveryLimiter } = require('../middleware/rateLimiters');

const router = express.Router();

router.post('/customer/register', authLimiter, controller.registerCustomer);
router.post('/customer/login', authLimiter, controller.loginCustomer);
router.post('/customer/verify-email', controller.verifyCustomerEmail);
router.get('/customer/verify-email', controller.verifyCustomerEmail);
router.post('/customer/resend-verification', recoveryLimiter, controller.resendVerification);
router.post('/customer/forgot-password', recoveryLimiter, controller.forgotCustomerPassword);

router.post('/reset-password', recoveryLimiter, controller.resetPassword);

router.post('/employee/login', authLimiter, controller.loginEmployee);
router.post('/employee/verify-2fa', authLimiter, controller.verifyEmployeeTwoFactor);
router.post('/employee/forgot-password', recoveryLimiter, controller.forgotEmployeePassword);
router.post('/employee/2fa/setup', authenticateJWT, requireRole('employee'), controller.setupEmployeeTwoFactor);
router.post('/employee/2fa/enable', authenticateJWT, requireRole('employee'), controller.enableEmployeeTwoFactor);

router.post('/admin/login', strictAdminLimiter, controller.loginAdmin);

router.post('/refresh', controller.refreshSession);
router.post('/logout', controller.logout);
router.get('/me', authenticateJWT, controller.getCurrentUser);

module.exports = router;