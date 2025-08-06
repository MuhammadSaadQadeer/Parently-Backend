/**
 * Authentication middleware
 * Verifies JWT tokens and adds user info to request
 */

const jwt = require('jsonwebtoken');

/**
 * Verify JWT token middleware
 */
const authenticateToken = (req, res, next) => {
	const authHeader = req.headers['authorization'];
	const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

	if (!token) {
		return res.status(401).json({
			success: false,
			error: 'Access token required',
		});
	}

	try {
		const decoded = jwt.verify(token, process.env.JWT_SECRET);
		req.user = decoded;
		next();
	} catch (error) {
		return res.status(403).json({
			success: false,
			error: 'Invalid or expired token',
		});
	}
};

/**
 * Optional authentication middleware
 * Adds user info if token is present, but doesn't require it
 */
const optionalAuth = (req, res, next) => {
	const authHeader = req.headers['authorization'];
	const token = authHeader && authHeader.split(' ')[1];

	if (token) {
		try {
			const decoded = jwt.verify(token, process.env.JWT_SECRET);
			req.user = decoded;
		} catch (error) {
			// Token is invalid, but we don't fail the request
			console.warn('Invalid token in optional auth:', error.message);
		}
	}

	next();
};

/**
 * Role-based authorization middleware
 */
const authorizeRoles = (...roles) => {
	return (req, res, next) => {
		if (!req.user) {
			return res.status(401).json({
				success: false,
				error: 'Authentication required',
			});
		}

		if (!roles.includes(req.user.role)) {
			return res.status(403).json({
				success: false,
				error: 'Insufficient permissions',
			});
		}

		next();
	};
};

module.exports = {
	authenticateToken,
	optionalAuth,
	authorizeRoles,
}; 