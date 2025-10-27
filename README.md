# Cypress (UI + API + Allure + CI)
Tech: Cypress, POM, Data-driven, Negative tests, API (ReqRes).

## Run local
- `npm i`
- `npm run cy:open` (interactive) / `npm run cy:run`
- `npm run report:allure` (generate + open report)

## Struktur & Highlights
- `cypress/pages` (POM)
- `cypress/fixtures` (data JSON untuk DDT)
- `cypress/e2e/login.cy.js` (positive/negative)
- `cypress/e2e/checkout.cy.js` (E2E)
- `cypress/e2e/api_reqres.cy.js` (API)
