module.exports = {
	testEnvironment: 'node',
	testMatch: ['**/tests/**/*.test.js'],
	collectCoverageFrom: [
		'src/**/*.js',
		'!src/**/*.test.js',
		'!src/utils/logger.js', // Exclude logger from coverage
	],
	coverageDirectory: 'coverage',
	coverageReporters: ['text', 'lcov', 'html'],
	setupFilesAfterEnv: ['<rootDir>/tests/setup.js'],
}; 