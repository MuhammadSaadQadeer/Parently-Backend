/**
 * Validation middleware for request validation
 * Uses Zod schemas for input validation with better TypeScript support
 */

const validateRequest = (schema) => {
	return (req, res, next) => {
		try {
			const result = schema.parse(req.body);
			req.body = result; // Replace with parsed data
			next();
		} catch (error) {
			if (error.errors) {
				const details = error.errors.map(err => ({
					field: err.path.join('.'),
					message: err.message,
				}));
				
				return res.status(400).json({
					success: false,
					error: 'Validation Error',
					details,
				});
			}
			
			return res.status(400).json({
				success: false,
				error: 'Validation Error',
				details: error.message,
			});
		}
	};
};

/**
 * Validate route parameters
 */
const validateParams = (schema) => {
	return (req, res, next) => {
		try {
			const result = schema.parse(req.params);
			req.params = result; // Replace with parsed data
			next();
		} catch (error) {
			if (error.errors) {
				const details = error.errors.map(err => ({
					field: err.path.join('.'),
					message: err.message,
				}));
				
				return res.status(400).json({
					success: false,
					error: 'Invalid parameters',
					details,
				});
			}
			
			return res.status(400).json({
				success: false,
				error: 'Invalid parameters',
				details: error.message,
			});
		}
	};
};

/**
 * Validate query parameters
 */
const validateQuery = (schema) => {
	return (req, res, next) => {
		try {
			const result = schema.parse(req.query);
			req.query = result; // Replace with parsed data
			next();
		} catch (error) {
			if (error.errors) {
				const details = error.errors.map(err => ({
					field: err.path.join('.'),
					message: err.message,
				}));
				
				return res.status(400).json({
					success: false,
					error: 'Invalid query parameters',
					details,
				});
			}
			
			return res.status(400).json({
				success: false,
				error: 'Invalid query parameters',
				details: error.message,
			});
		}
	};
};

/**
 * Safe validation - doesn't fail the request, just logs validation errors
 */
const safeValidate = (schema, data) => {
	try {
		return { success: true, data: schema.parse(data) };
	} catch (error) {
		return {
			success: false,
			errors: error.errors?.map(err => ({
				field: err.path.join('.'),
				message: err.message,
			})) || [error.message],
		};
	}
};

module.exports = {
	validateRequest,
	validateParams,
	validateQuery,
	safeValidate,
}; 