export class LoginPage {
  visit() { cy.visit('/'); }
  username() { return cy.get('[data-test="username"]'); }
  password() { return cy.get('[data-test="password"]'); }
  loginBtn() { return cy.get('[data-test="login-button"]'); }
  error() { return cy.get('[data-test="error"]'); }

  login(u, p) {
    if (u) this.username().clear().type(u);
    if (p) this.password().clear().type(p);
    this.loginBtn().click();
  }
}
