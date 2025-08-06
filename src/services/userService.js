/**
 * User service layer
 * Handles business logic for user operations
 */

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Mock database - replace with actual database operations
let users = [
	{
		id: 1,
		name: 'John Doe',
		email: 'john@example.com',
		password: '$2b$10$example.hash', // This would be hashed
		role: 'user',
		createdAt: new Date('2024-01-01'),
	},
	{
		id: 2,
		name: 'Jane Smith',
		email: 'jane@example.com',
		password: '$2b$10$example.hash',
		role: 'admin',
		createdAt: new Date('2024-01-02'),
	},
];

class UserService {
	/**
	 * Find all users with pagination, search, and sorting
	 */
	async findAll(options = {}) {
		const { page = 1, limit = 10, search = '', sortBy = 'createdAt', sortOrder = 'desc' } = options;
		
		// Filter users based on search
		let filteredUsers = users;
		if (search) {
			const searchLower = search.toLowerCase();
			filteredUsers = users.filter(user => 
				user.name.toLowerCase().includes(searchLower) ||
				user.email.toLowerCase().includes(searchLower)
			);
		}
		
		// Sort users
		filteredUsers.sort((a, b) => {
			let aValue = a[sortBy];
			let bValue = b[sortBy];
			
			// Handle date sorting
			if (sortBy === 'createdAt') {
				aValue = new Date(aValue).getTime();
				bValue = new Date(bValue).getTime();
			}
			
			if (sortOrder === 'asc') {
				return aValue > bValue ? 1 : -1;
			} else {
				return aValue < bValue ? 1 : -1;
			}
		});
		
		// Calculate pagination
		const total = filteredUsers.length;
		const totalPages = Math.ceil(total / limit);
		const startIndex = (page - 1) * limit;
		const endIndex = startIndex + limit;
		const paginatedUsers = filteredUsers.slice(startIndex, endIndex);
		
		// Remove passwords from response
		const usersWithoutPasswords = paginatedUsers.map(user => {
			const { password, ...userWithoutPassword } = user;
			return userWithoutPassword;
		});
		
		return {
			users: usersWithoutPasswords,
			pagination: {
				page,
				limit,
				total,
				totalPages,
				hasNextPage: page < totalPages,
				hasPrevPage: page > 1,
			},
		};
	}

	/**
	 * Find user by ID
	 */
	async findById(id) {
		const user = users.find(u => u.id === parseInt(id));
		if (!user) {
			return null;
		}
		
		const { password, ...userWithoutPassword } = user;
		return userWithoutPassword;
	}

	/**
	 * Find user by email
	 */
	async findByEmail(email) {
		return users.find(u => u.email === email);
	}

	/**
	 * Create a new user
	 */
	async create(userData) {
		// Check if user already exists
		const existingUser = await this.findByEmail(userData.email);
		if (existingUser) {
			throw new Error('User with this email already exists');
		}

		// Hash password
		const saltRounds = 10;
		const hashedPassword = await bcrypt.hash(userData.password, saltRounds);

		// Create new user
		const newUser = {
			id: users.length + 1,
			...userData,
			password: hashedPassword,
			createdAt: new Date(),
		};

		users.push(newUser);

		// Return user without password
		const { password, ...userWithoutPassword } = newUser;
		return userWithoutPassword;
	}

	/**
	 * Update user
	 */
	async update(id, updateData) {
		const userIndex = users.findIndex(u => u.id === parseInt(id));
		if (userIndex === -1) {
			throw new Error('User not found');
		}

		// Update user data
		users[userIndex] = {
			...users[userIndex],
			...updateData,
			updatedAt: new Date(),
		};

		const { password, ...userWithoutPassword } = users[userIndex];
		return userWithoutPassword;
	}

	/**
	 * Delete user
	 */
	async delete(id) {
		const userIndex = users.findIndex(u => u.id === parseInt(id));
		if (userIndex === -1) {
			throw new Error('User not found');
		}

		const deletedUser = users.splice(userIndex, 1)[0];
		const { password, ...userWithoutPassword } = deletedUser;
		return userWithoutPassword;
	}

	/**
	 * Authenticate user
	 */
	async authenticate(email, password) {
		const user = await this.findByEmail(email);
		if (!user) {
			throw new Error('Invalid credentials');
		}

		const isPasswordValid = await bcrypt.compare(password, user.password);
		if (!isPasswordValid) {
			throw new Error('Invalid credentials');
		}

		const { password: _, ...userWithoutPassword } = user;
		return userWithoutPassword;
	}

	/**
	 * Generate JWT token
	 */
	generateToken(user) {
		return jwt.sign(
			{
				id: user.id,
				email: user.email,
				role: user.role,
			},
			process.env.JWT_SECRET,
			{
				expiresIn: process.env.JWT_EXPIRES_IN || '24h',
			}
		);
	}

	/**
	 * Change user password
	 */
	async changePassword(userId, currentPassword, newPassword) {
		const user = users.find(u => u.id === parseInt(userId));
		if (!user) {
			throw new Error('User not found');
		}

		const isCurrentPasswordValid = await bcrypt.compare(currentPassword, user.password);
		if (!isCurrentPasswordValid) {
			throw new Error('Current password is incorrect');
		}

		const saltRounds = 10;
		const hashedNewPassword = await bcrypt.hash(newPassword, saltRounds);

		user.password = hashedNewPassword;
		user.updatedAt = new Date();

		return { message: 'Password updated successfully' };
	}
}

module.exports = new UserService(); 