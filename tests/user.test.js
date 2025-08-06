/**
 * User API tests
 * Tests for user-related endpoints
 */

const request = require('supertest');
const app = require('../app');

describe('User API', () => {
	describe('POST /api/users/register', () => {
		it('should create a new user with valid data', async () => {
			const userData = {
				name: 'Test User',
				email: 'test@example.com',
				password: 'password123',
			};

			const response = await request(app)
				.post('/api/users/register')
				.send(userData)
				.expect(201);

			expect(response.body.success).toBe(true);
			expect(response.body.data.user).toHaveProperty('id');
			expect(response.body.data.user.name).toBe(userData.name);
			expect(response.body.data.user.email).toBe(userData.email);
			expect(response.body.data.user).not.toHaveProperty('password');
			expect(response.body.data).toHaveProperty('token');
		});

		it('should return 400 for invalid email', async () => {
			const userData = {
				name: 'Test User',
				email: 'invalid-email',
				password: 'password123',
			};

			const response = await request(app)
				.post('/api/users/register')
				.send(userData)
				.expect(400);

			expect(response.body.success).toBe(false);
			expect(response.body.error).toBe('Validation Error');
		});

		it('should return 400 for short password', async () => {
			const userData = {
				name: 'Test User',
				email: 'test2@example.com',
				password: '123',
			};

			const response = await request(app)
				.post('/api/users/register')
				.send(userData)
				.expect(400);

			expect(response.body.success).toBe(false);
			expect(response.body.error).toBe('Validation Error');
		});
	});

	describe('POST /api/users/login', () => {
		it('should login with valid credentials', async () => {
			// First register a user
			const userData = {
				name: 'Login Test User',
				email: 'login@example.com',
				password: 'password123',
			};

			await request(app).post('/api/users/register').send(userData);

			// Then try to login
			const loginData = {
				email: 'login@example.com',
				password: 'password123',
			};

			const response = await request(app)
				.post('/api/users/login')
				.send(loginData)
				.expect(200);

			expect(response.body.success).toBe(true);
			expect(response.body.data).toHaveProperty('user');
			expect(response.body.data).toHaveProperty('token');
			expect(response.body.data.user.email).toBe(loginData.email);
		});

		it('should return error for invalid credentials', async () => {
			// First register a user
			const userData = {
				name: 'Login Test User 2',
				email: 'login2@example.com',
				password: 'password123',
			};

			await request(app).post('/api/users/register').send(userData);

			// Then try to login with wrong password
			const loginData = {
				email: 'login2@example.com',
				password: 'wrongpassword',
			};

			const response = await request(app)
				.post('/api/users/login')
				.send(loginData)
				.expect(500);

			expect(response.body.success).toBe(false);
		});
	});

	describe('GET /api/users/profile', () => {
		it('should get user profile with valid token', async () => {
			// Create a user and get token
			const userData = {
				name: 'Profile Test User',
				email: 'profile@example.com',
				password: 'password123',
			};

			const registerResponse = await request(app)
				.post('/api/users/register')
				.send(userData);

			const authToken = registerResponse.body.data.token;

			const response = await request(app)
				.get('/api/users/profile')
				.set('Authorization', `Bearer ${authToken}`)
				.expect(200);

			expect(response.body.success).toBe(true);
			expect(response.body.data).toHaveProperty('id');
			expect(response.body.data.email).toBe('profile@example.com');
		});

		it('should return 401 without token', async () => {
			const response = await request(app).get('/api/users/profile').expect(401);

			expect(response.body.success).toBe(false);
			expect(response.body.error).toBe('Access token required');
		});
	});

	describe('PUT /api/users/profile', () => {
		it('should update user profile with valid data', async () => {
			// Create a user and get token
			const userData = {
				name: 'Update Test User',
				email: 'update@example.com',
				password: 'password123',
			};

			const registerResponse = await request(app)
				.post('/api/users/register')
				.send(userData);

			const authToken = registerResponse.body.data.token;

			const updateData = {
				name: 'Updated Name',
			};

			const response = await request(app)
				.put('/api/users/profile')
				.set('Authorization', `Bearer ${authToken}`)
				.send(updateData)
				.expect(200);

			expect(response.body.success).toBe(true);
			expect(response.body.data.name).toBe(updateData.name);
			expect(response.body.message).toBe('Profile updated successfully');
		});

		it('should return 400 for invalid email', async () => {
			// Create a user and get token
			const userData = {
				name: 'Update Test User 2',
				email: 'update2@example.com',
				password: 'password123',
			};

			const registerResponse = await request(app)
				.post('/api/users/register')
				.send(userData);

			const authToken = registerResponse.body.data.token;

			const updateData = {
				email: 'invalid-email',
			};

			const response = await request(app)
				.put('/api/users/profile')
				.set('Authorization', `Bearer ${authToken}`)
				.send(updateData)
				.expect(400);

			expect(response.body.success).toBe(false);
			expect(response.body.error).toBe('Validation Error');
		});
	});
});
