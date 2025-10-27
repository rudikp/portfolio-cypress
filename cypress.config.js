const { defineConfig } = require('cypress');
const allureWriter = require("@shelex/cypress-allure-plugin/writer");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://www.saucedemo.com",
    setupNodeEvents(on, config) {
      allureWriter(on, config);
      return config;
    },
    specPattern: "cypress/e2e/**/*.cy.js",
    video: true,
    screenshotsFolder: "cypress/screenshots",
    videosFolder: "cypress/videos",
    defaultCommandTimeout: 10000,
    chromeWebSecurity: false,
    env: {
      allure: true,
      allureResultsPath: "allure-results",
      allureReuseAfterSpec: true
    }
  }
});
