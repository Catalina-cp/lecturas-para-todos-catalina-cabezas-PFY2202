const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    video: false,
    setupNodeEvents(on, config) {
      // Recolecta la cobertura de las pruebas end-to-end (código instrumentado con vite-plugin-istanbul).
      require('@cypress/code-coverage/task')(on, config);
      return config;
    },
  },
});
