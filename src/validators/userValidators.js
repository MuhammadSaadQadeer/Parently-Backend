/**
 * User validation schemas using Zod
 */

const { z } = require('zod');

// User creation schema
const createUserSchema = z.object({
	name: z
		.string()
		.min(2, 'Name must be at least 2 characters long')
		.max(50, 'Name cannot exceed 50 characters'),
	email: z.string().email('Please provide a valid email address'),
	password: z.string().min(6, 'Password must be at least 6 characters long'),
	role: z.enum(['user', 'admin']).default('user'),
	age: z.number().int().min(0).max(120).optional(),
});

// User update schema
const updateUserSchema = z
	.object({
		name: z.string().min(2).max(50).optional(),
		email: z.string().email().optional(),
		age: z.number().int().min(0).max(120).optional(),
		role: z.enum(['user', 'admin']).optional(),
	})
	.refine((data) => Object.keys(data).length > 0, {
		message: 'At least one field must be provided',
	});

// User ID parameter validation
const userIdSchema = z.object({
	id: z.string().min(1, 'User ID is required'),
});

// Login schema
const loginSchema = z.object({
	email: z.string().email('Please provide a valid email address'),
	password: z.string().min(1, 'Password is required'),
});

// Password reset schema
const passwordResetSchema = z.object({
	email: z.string().email('Please provide a valid email address'),
});

// New password schema
const newPasswordSchema = z
	.object({
		password: z.string().min(6, 'Password must be at least 6 characters long'),
		confirmPassword: z.string().min(1, 'Password confirmation is required'),
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: 'Passwords must match',
		path: ['confirmPassword'],
	});

// Query parameters for pagination
const paginationSchema = z.object({
	page: z.string().transform(Number).pipe(z.number().int().min(1)).default('1'),
	limit: z
		.string()
		.transform(Number)
		.pipe(z.number().int().min(1).max(100))
		.default('10'),
	search: z.string().optional(),
	sortBy: z.enum(['name', 'email', 'createdAt']).default('createdAt'),
	sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

module.exports = {
	createUserSchema,
	updateUserSchema,
	userIdSchema,
	loginSchema,
	passwordResetSchema,
	newPasswordSchema,
	paginationSchema,
};
