import '@shelex/cypress-allure-plugin';
import './commands';
Cypress.on('uncaught:exception', () => false); // tahan flaky popup/JS error
