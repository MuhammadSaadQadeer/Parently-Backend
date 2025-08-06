/**
 * Response utility functions
 * Provides consistent API response formatting
 */

/**
 * Success response helper
 */
const successResponse = (res, data = null, message = 'Success', statusCode = 200) => {
	const response = {
		success: true,
		message,
		timestamp: new Date().toISOString(),
	};

	if (data !== null) {
		response.data = data;
	}

	return res.status(statusCode).json(response);
};

/**
 * Error response helper
 */
const errorResponse = (res, error = 'An error occurred', statusCode = 500, details = null) => {
	const response = {
		success: false,
		error,
		timestamp: new Date().toISOString(),
	};

	if (details) {
		response.details = details;
	}

	return res.status(statusCode).json(response);
};

/**
 * Pagination response helper
 */
const paginatedResponse = (res, data, page, limit, total) => {
	const totalPages = Math.ceil(total / limit);
	const hasNextPage = page < totalPages;
	const hasPrevPage = page > 1;

	const response = {
		success: true,
		data,
		pagination: {
			page: parseInt(page),
			limit: parseInt(limit),
			total,
			totalPages,
			hasNextPage,
			hasPrevPage,
		},
		timestamp: new Date().toISOString(),
	};

	return res.json(response);
};

/**
 * Created response helper
 */
const createdResponse = (res, data, message = 'Resource created successfully') => {
	return successResponse(res, data, message, 201);
};

/**
 * No content response helper
 */
const noContentResponse = (res) => {
	return res.status(204).send();
};

/**
 * Not found response helper
 */
const notFoundResponse = (res, message = 'Resource not found') => {
	return errorResponse(res, message, 404);
};

/**
 * Bad request response helper
 */
const badRequestResponse = (res, message = 'Bad request', details = null) => {
	return errorResponse(res, message, 400, details);
};

/**
 * Unauthorized response helper
 */
const unauthorizedResponse = (res, message = 'Unauthorized') => {
	return errorResponse(res, message, 401);
};

/**
 * Forbidden response helper
 */
const forbiddenResponse = (res, message = 'Forbidden') => {
	return errorResponse(res, message, 403);
};

/**
 * Validation error response helper
 */
const validationErrorResponse = (res, details) => {
	return errorResponse(res, 'Validation Error', 400, details);
};

module.exports = {
	successResponse,
	errorResponse,
	paginatedResponse,
	createdResponse,
	noContentResponse,
	notFoundResponse,
	badRequestResponse,
	unauthorizedResponse,
	forbiddenResponse,
	validationErrorResponse,
}; 