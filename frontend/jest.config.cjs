/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'],
  moduleNameMapper: { '\\.(css)$': 'identity-obj-proxy' },
  testMatch: ['<rootDir>/src/**/*.test.{js,jsx}'],
  collectCoverageFrom: [
    'src/**/*.{js,jsx}',
    '!src/main.jsx',
    '!src/setupTests.js',
    '!src/test/**',
    '!src/__tests__/**',
  ],
  coverageDirectory: 'coverage/unit',
  coverageReporters: ['text', 'html', 'lcov'],
  // El requisito pide más de 70 %: se exige 75 % como mínimo.
  coverageThreshold: {
    global: { statements: 75, branches: 75, functions: 75, lines: 75 },
  },
};
