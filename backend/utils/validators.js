const { z } = require('zod');

const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .max(128)
  .regex(/[A-Z]/, 'Password must include an uppercase letter')
  .regex(/[a-z]/, 'Password must include a lowercase letter')
  .regex(/[0-9]/, 'Password must include a number');

const customerRegisterSchema = z
  .object({
    firstName: z.string().trim().min(1, 'First name is required').max(60),
    lastName: z.string().trim().min(1, 'Last name is required').max(60),
    email: z.string().trim().email('Valid email is required'),
    phoneNumber: z.string().trim().min(7, 'Phone number is required').max(25),
    address: z.string().trim().min(5, 'Address is required').max(250),
    password: passwordSchema,
    confirmPassword: z.string()
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword']
  });

const customerLoginSchema = z.object({
  email: z.string().trim().email('Valid email is required'),
  password: z.string().min(1, 'Password is required'),
  rememberMe: z.boolean().optional().default(false)
});

const employeeLoginSchema = z.object({
  employeeId: z.string().trim().min(2, 'Employee ID is required').max(40),
  email: z.string().trim().email('Valid email is required'),
  password: z.string().min(1, 'Password is required'),
  totpCode: z.string().trim().optional()
});

const adminLoginSchema = z.object({
  email: z.string().trim().email('Valid email is required'),
  password: z.string().min(1, 'Password is required'),
  securityCode: z.string().trim().min(4, 'Security verification code is required')
});

const resetPasswordSchema = z
  .object({
    token: z.string().min(16, 'Invalid reset token'),
    scope: z.enum(['customer', 'employee']).optional().default('customer'),
    password: passwordSchema,
    confirmPassword: z.string()
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword']
  });

module.exports = {
  customerRegisterSchema,
  customerLoginSchema,
  employeeLoginSchema,
  adminLoginSchema,
  resetPasswordSchema
};