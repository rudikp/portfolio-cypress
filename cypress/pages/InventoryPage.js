export class InventoryPage {
  title() { return cy.get('.title'); }
  addFirstTwoItems() { cy.get('.inventory_item').eq(0).find('button').click(); cy.get('.inventory_item').eq(1).find('button').click(); }
  cartIcon() { return cy.get('.shopping_cart_link'); }
}
