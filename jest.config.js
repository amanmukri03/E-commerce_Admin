export default {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/setupTests.js'],
  moduleNameMapper: { '\\.(css|less|scss)$': 'identity-obj-proxy' }
};
