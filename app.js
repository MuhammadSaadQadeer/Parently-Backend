/**
 * Main application file
 * Express.js backend API server
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');

// Import middleware
const errorHandler = require('./src/middleware/errorHandler');
const logger = require('./src/utils/logger');

// Import routes
const userRoutes = require('./src/routes/userRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet());

// CORS configuration
app.use(
	cors({
		origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
		credentials: true,
	})
);

// Compression middleware
app.use(compression());

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Logging middleware
app.use(morgan('combined', { stream: logger.stream }));

// Request logging middleware
app.use((req, res, next) => {
	logger.info(`${req.method} ${req.path} - ${req.ip}`);
	next();
});

// Health check endpoint
app.get('/health', (req, res) => {
	res.json({
		success: true,
		message: 'Server is healthy',
		timestamp: new Date().toISOString(),
		uptime: process.uptime(),
	});
});

// API routes
const apiPrefix = process.env.API_PREFIX || '/api';
app.use(`${apiPrefix}/users`, userRoutes);

// Root endpoint
app.get('/', (req, res) => {
	res.json({
		success: true,
		message: 'Welcome to Parently Backend API',
		version: process.env.API_VERSION || 'v1',
		timestamp: new Date().toISOString(),
	});
});

// 404 handler - use a proper catch-all route
app.use((req, res) => {
	res.status(404).json({
		success: false,
		error: 'Route not found',
		path: req.originalUrl,
		timestamp: new Date().toISOString(),
	});
});

// Global error handler (must be last)
app.use(errorHandler);

// Graceful shutdown
process.on('SIGTERM', () => {
	logger.info('SIGTERM received, shutting down gracefully');
	process.exit(0);
});

process.on('SIGINT', () => {
	logger.info('SIGINT received, shutting down gracefully');
	process.exit(0);
});

// Start server
app.listen(PORT, () => {
	logger.info(`Server is running on http://localhost:${PORT}`);
	logger.info(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;
