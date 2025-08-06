/**
 * User controller
 * Handles HTTP requests for user operations
 */

const UserService = require('../services/userService');

const UserController = {
	/**
	 * Get all users with pagination, search, and sorting
	 */
	async getAll(req, res, next) {
		try {
			const { page, limit, search, sortBy, sortOrder } = req.query;
			
			const result = await UserService.findAll({
				page: parseInt(page),
				limit: parseInt(limit),
				search,
				sortBy,
				sortOrder,
			});

			res.json({
				success: true,
				data: result.users,
				pagination: result.pagination,
			});
		} catch (error) {
			next(error);
		}
	},

	/**
	 * Get user by ID
	 */
	async getById(req, res, next) {
		try {
			const { id } = req.params;

			// Validate ID parameter
			if (!id || isNaN(parseInt(id))) {
				return res.status(400).json({
					success: false,
					error: 'Invalid user ID',
				});
			}

			const user = await UserService.findById(id);

			if (!user) {
				return res.status(404).json({
					success: false,
					error: 'User not found',
				});
			}

			res.json({
				success: true,
				data: user,
			});
		} catch (error) {
			next(error);
		}
	},

	/**
	 * Create new user
	 */
	async create(req, res, next) {
		try {
			const userData = req.body;
			const newUser = await UserService.create(userData);

			res.status(201).json({
				success: true,
				data: newUser,
				message: 'User created successfully',
			});
		} catch (error) {
			next(error);
		}
	},

	/**
	 * Update user
	 */
	async update(req, res, next) {
		try {
			const { id } = req.params;
			const updateData = req.body;

			// Validate ID parameter
			if (!id || isNaN(parseInt(id))) {
				return res.status(400).json({
					success: false,
					error: 'Invalid user ID',
				});
			}

			const updatedUser = await UserService.update(id, updateData);

			res.json({
				success: true,
				data: updatedUser,
				message: 'User updated successfully',
			});
		} catch (error) {
			next(error);
		}
	},

	/**
	 * Delete user
	 */
	async delete(req, res, next) {
		try {
			const { id } = req.params;

			// Validate ID parameter
			if (!id || isNaN(parseInt(id))) {
				return res.status(400).json({
					success: false,
					error: 'Invalid user ID',
				});
			}

			const deletedUser = await UserService.delete(id);

			res.json({
				success: true,
				data: deletedUser,
				message: 'User deleted successfully',
			});
		} catch (error) {
			next(error);
		}
	},

	/**
	 * User login
	 */
	async login(req, res, next) {
		try {
			const { email, password } = req.body;

			const user = await UserService.authenticate(email, password);
			const token = UserService.generateToken(user);

			res.json({
				success: true,
				data: {
					user,
					token,
				},
				message: 'Login successful',
			});
		} catch (error) {
			next(error);
		}
	},

	/**
	 * User registration
	 */
	async register(req, res, next) {
		try {
			const userData = req.body;
			const newUser = await UserService.create(userData);
			const token = UserService.generateToken(newUser);

			res.status(201).json({
				success: true,
				data: {
					user: newUser,
					token,
				},
				message: 'Registration successful',
			});
		} catch (error) {
			next(error);
		}
	},

	/**
	 * Get current user profile
	 */
	async getProfile(req, res, next) {
		try {
			const userId = req.user.id;
			const user = await UserService.findById(userId);

			if (!user) {
				return res.status(404).json({
					success: false,
					error: 'User not found',
				});
			}

			res.json({
				success: true,
				data: user,
			});
		} catch (error) {
			next(error);
		}
	},

	/**
	 * Update current user profile
	 */
	async updateProfile(req, res, next) {
		try {
			const userId = req.user.id;
			const updateData = req.body;

			const updatedUser = await UserService.update(userId, updateData);

			res.json({
				success: true,
				data: updatedUser,
				message: 'Profile updated successfully',
			});
		} catch (error) {
			next(error);
		}
	},

	/**
	 * Change password
	 */
	async changePassword(req, res, next) {
		try {
			const userId = req.user.id;
			const { currentPassword, newPassword } = req.body;

			await UserService.changePassword(userId, currentPassword, newPassword);

			res.json({
				success: true,
				message: 'Password changed successfully',
			});
		} catch (error) {
			next(error);
		}
	},
};

module.exports = UserController; 