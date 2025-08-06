/**
 * Global error handling middleware
 * Handles both synchronous and asynchronous errors
 */

const errorHandler = (err, req, res, next) => {
	console.error('Error:', err);

	// Determine if we're in development mode
	const isDevelopment = process.env.NODE_ENV === 'development';

	// Default error status and message
	const status = err.status || err.statusCode || 500;
	const message = err.message || 'Internal Server Error';

	// Create error response object
	const errorResponse = {
		success: false,
		error: message,
		timestamp: new Date().toISOString(),
		path: req.path,
		method: req.method,
	};

	// Include stack trace in development
	if (isDevelopment && err.stack) {
		errorResponse.stack = err.stack;
	}

	// Handle specific error types
	if (err.name === 'ValidationError') {
		errorResponse.status = 400;
		errorResponse.error = 'Validation Error';
		errorResponse.details = err.details || err.message;
	}

	if (err.name === 'UnauthorizedError') {
		errorResponse.status = 401;
		errorResponse.error = 'Unauthorized';
	}

	if (err.name === 'NotFoundError') {
		errorResponse.status = 404;
		errorResponse.error = 'Resource not found';
	}

	res.status(status).json(errorResponse);
};

module.exports = errorHandler; 