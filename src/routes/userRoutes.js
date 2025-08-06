/**
 * User routes
 * Defines all user-related API endpoints
 */

const express = require('express');
const router = express.Router();

const UserController = require('../controllers/userController');
const { validateRequest, validateParams, validateQuery } = require('../middleware/validation');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const {
	createUserSchema,
	updateUserSchema,
	userIdSchema,
	loginSchema,
	passwordResetSchema,
	newPasswordSchema,
	paginationSchema,
} = require('../validators/userValidators');

// Public routes
router.post('/register', validateRequest(createUserSchema), UserController.register);
router.post('/login', validateRequest(loginSchema), UserController.login);

// Protected routes
router.use(authenticateToken);

// User profile routes
router.get('/profile', UserController.getProfile);
router.put('/profile', validateRequest(updateUserSchema), UserController.updateProfile);
router.put('/change-password', validateRequest(newPasswordSchema), UserController.changePassword);

// Admin routes with pagination
router.get('/', authorizeRoles('admin'), validateQuery(paginationSchema), UserController.getAll);
router.get('/:id', authorizeRoles('admin'), validateParams(userIdSchema), UserController.getById);
router.put('/:id', authorizeRoles('admin'), validateParams(userIdSchema), validateRequest(updateUserSchema), UserController.update);
router.delete('/:id', authorizeRoles('admin'), validateParams(userIdSchema), UserController.delete);

module.exports = router; 