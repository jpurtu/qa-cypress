const { Given, When, Then } = require('@badeball/cypress-cucumber-preprocessor');

Given('el usuario está en la página de login', () => {
  cy.visit('https://www.saucedemo.com');
});

When('ingresa usuario {string} y contraseña {string}', (usuario, password) => {
  cy.get('#user-name').type(usuario);
  cy.get('#password').type(password);
  cy.get('#login-button').click();
});

Then('debe ver el catálogo de productos', () => {
  cy.url().should('include', '/inventory.html');
});

Then('debe ver un mensaje de error', () => {
  cy.get('[data-test="error"]').should('be.visible');
});
