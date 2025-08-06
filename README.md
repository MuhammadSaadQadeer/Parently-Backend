# Parently Backend

A robust Express.js backend API built with best practices for security, scalability, and maintainability.

## Features

- 🔐 **Authentication & Authorization**: JWT-based authentication with role-based access control
- ✅ **Input Validation**: Comprehensive validation using Zod schemas with TypeScript support
- 🛡️ **Security**: Helmet, CORS, and other security middleware
- 📝 **Logging**: Structured logging with Winston
- 🧪 **Testing**: Jest and Supertest for comprehensive testing
- 📊 **Error Handling**: Global error handling with consistent response formats
- 🚀 **Performance**: Compression and optimization middleware
- 📄 **Pagination**: Built-in pagination with search and sorting capabilities

## Project Structure

```
parently-backend/
├── src/
│   ├── controllers/     # Route handlers
│   ├── middleware/      # Custom middleware
│   ├── models/         # Data models
│   ├── routes/         # Route definitions
│   ├── services/       # Business logic
│   ├── utils/          # Helper functions
│   └── validators/     # Input validation schemas (Zod)
├── tests/              # Test files
├── .cursorrules.md     # Cursor AI rules
├── .eslintrc.js        # ESLint configuration
├── .prettierrc         # Prettier configuration
├── jest.config.js      # Jest configuration
├── app.js             # Main application file
└── package.json       # Dependencies and scripts
```

## Quick Start

### Prerequisites

- Node.js >= 18.0.0
- npm or pnpm

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Create environment file:
   ```bash
   cp .env.example .env
   ```

4. Update environment variables in `.env`

### Development

Start the development server:
```bash
pnpm dev
```

The server will start on `http://localhost:3000`

### Testing

Run tests:
```bash
pnpm test
```

Run tests with coverage:
```bash
pnpm test:coverage
```

### Linting and Formatting

Lint code:
```bash
pnpm lint
```

Fix linting issues:
```bash
pnpm lint:fix
```

Format code:
```bash
pnpm format
```

## API Endpoints

### Authentication
- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - Login user

### User Management
- `GET /api/users/profile` - Get current user profile (authenticated)
- `PUT /api/users/profile` - Update current user profile (authenticated)
- `PUT /api/users/change-password` - Change password (authenticated)

### Admin Routes (with Pagination)
- `GET /api/users` - Get all users with pagination (admin only)
  - Query parameters: `page`, `limit`, `search`, `sortBy`, `sortOrder`
  - Example: `GET /api/users?page=1&limit=10&search=john&sortBy=name&sortOrder=asc`
- `GET /api/users/:id` - Get user by ID (admin only)
- `PUT /api/users/:id` - Update user (admin only)
- `DELETE /api/users/:id` - Delete user (admin only)

### Health Check
- `GET /health` - Server health check

## Environment Variables

Create a `.env` file with the following variables:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=24h

# API Configuration
API_VERSION=v1
API_PREFIX=/api

# CORS Configuration
CORS_ORIGIN=http://localhost:3000
```

## Response Format

All API responses follow a consistent format:

### Success Response
```json
{
  "success": true,
  "data": {...},
  "message": "Success message",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Paginated Response
```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "totalPages": 3,
    "hasNextPage": true,
    "hasPrevPage": false
  }
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error message",
  "details": [
    {
      "field": "email",
      "message": "Please provide a valid email address"
    }
  ],
  "timestamp": "2024-01-01T00:00:00.000Z",
  "path": "/api/users",
  "method": "GET"
}
```

## Validation with Zod

The project uses Zod for schema validation, providing:

- **Type Safety**: Better TypeScript support
- **Runtime Validation**: Comprehensive input validation
- **Error Messages**: Clear, customizable error messages
- **Transformation**: Automatic data transformation and parsing
- **Composition**: Easy schema composition and reuse

### Example Validation Schema
```javascript
const userSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please provide a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.enum(['user', 'admin']).default('user'),
});
```

## Security Features

- **Helmet**: Security headers
- **CORS**: Cross-origin resource sharing
- **Input Validation**: Zod schemas for all inputs
- **Password Hashing**: bcrypt for secure password storage
- **JWT Authentication**: Secure token-based authentication
- **Rate Limiting**: Built-in protection against abuse

## Development Guidelines

### Code Style
- Use ESLint and Prettier for consistent code formatting
- Follow the established patterns in the codebase
- Write comprehensive tests for all functionality

### Error Handling
- Use try-catch blocks for async operations
- Return consistent error responses
- Log errors with appropriate detail levels

### Security
- Validate all user inputs with Zod
- Never expose sensitive information in error messages
- Use environment variables for configuration
- Implement proper authentication and authorization

### Validation
- Use Zod schemas for all input validation
- Provide clear error messages
- Transform data when necessary
- Use composition for complex schemas

## Testing

The project includes comprehensive tests:

- **Unit Tests**: Test individual functions and services
- **Integration Tests**: Test API endpoints
- **Authentication Tests**: Test JWT functionality
- **Validation Tests**: Test Zod validation schemas

Run tests with:
```bash
pnpm test
```

## Contributing

1. Follow the established code patterns
2. Write tests for new functionality
3. Update documentation as needed
4. Ensure all tests pass before submitting
5. Use Zod for all new validation schemas

## License

ISC License 