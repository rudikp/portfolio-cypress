// cypress/e2e/api_jsonplaceholder.cy.js
describe('API Suite - JSONPlaceholder', () => {
  const api = 'https://jsonplaceholder.typicode.com';

  it('GET posts list (200)', () => {
    cy.request({
      method: 'GET',
      url: `${api}/posts`,
      retryOnStatusCodeFailure: true,
      retryOnNetworkFailure: true
    }).then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body).to.be.an('array').and.not.empty;
    });
  });

  it('POST create post (201)', () => {
    cy.request({
      method: 'POST',
      url: `${api}/posts`,
      body: { title: 'QA', body: 'portfolio', userId: 1 }
    }).then((res) => {
      expect(res.status).to.eq(201);
      expect(res.body).to.have.property('id');
    });
  });

  it('Negative: 404 not found', () => {
    cy.request({ url: `${api}/invalid-endpoint`, failOnStatusCode: false })
      .its('status').should('eq', 404);
  });
});
