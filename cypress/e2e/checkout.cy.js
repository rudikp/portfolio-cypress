// cypress/e2e/checkout.cy.js
describe('Checkout Flow - SauceDemo', () => {
  const login = () => {
    cy.visit('/');                                    
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce', { log: false });
    cy.get('[data-test="login-button"]').click();
    cy.url().should('include', 'inventory.html');      
  };

  beforeEach(() => {
    login();

    // reset app state biar cart kosong (pakai ID bawaan SauceDemo)
    cy.get('#react-burger-menu-btn').click();
    cy.get('#reset_sidebar_link').click();            
    cy.get('#react-burger-cross-btn').click();
    cy.get('.title').should('contain', 'Products');
  });

  it('Complete checkout successfully', () => {
    // add 2 items
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    // cart -> checkout step one
    cy.get('.shopping_cart_link').click();
    cy.url().should('include', 'cart.html');
    cy.get('[data-test="checkout"]').click();
    cy.url().should('include', 'checkout-step-one.html');

    // isi form
    cy.fixture('checkoutData').then(d => {
      cy.get('[data-test="firstName"]').type(d.firstName);
      cy.get('[data-test="lastName"]').type(d.lastName);
      cy.get('[data-test="postalCode"]').type(d.postalCode);
    });
    cy.get('[data-test="continue"]').click();
    cy.url().should('include', 'checkout-step-two.html');

    // cek total & finish
    cy.get('.summary_total_label').should('contain.text', 'Total');
    cy.get('[data-test="finish"]').click();
    cy.contains('Thank you for your order!').should('be.visible');
  });

  it('Negative: block checkout when form empty', () => {
    // perlu 1 item supaya bisa ke checkout
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    cy.get('.shopping_cart_link').click();
    cy.url().should('include', 'cart.html');
    cy.get('[data-test="checkout"]').click();
    cy.url().should('include', 'checkout-step-one.html');

    // submit tanpa isi form
    cy.get('[data-test="continue"]').click();
    cy.get('[data-test="error"]').should('contain', 'First Name is required');
  });
});
