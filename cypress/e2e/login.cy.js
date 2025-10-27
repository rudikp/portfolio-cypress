import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

describe('Login Suite - Data Driven', () => {
  const login = new LoginPage();
  const inv = new InventoryPage();

  beforeEach(() => {
    login.visit();
    // handle unexpected alerts/popup
    cy.on('window:alert', () => true);
    cy.on('window:confirm', () => true);
  });

  it('DDT login with multiple datasets', () => {
    cy.fixture('users').then((users) => {
      users.forEach(set => {
        login.visit();
        login.login(set.username, set.password);

        if (set.expected === 'pass') {
          inv.title().should('contain.text', 'Products');
        } else if (set.expected === 'locked') {
          login.error().should('contain.text', 'locked out');
        } else {
          login.error().should('be.visible');
        }
      });
    });
  });
});
