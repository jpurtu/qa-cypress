describe('Login — Swag Labs', () => {

  beforeEach(() => {
    cy.visit('https://www.saucedemo.com');
  });

  it('TC-001: login válido', () => {
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
    cy.url().should('include', '/inventory.html');
  });

  it('TC-002: login inválido', () => {
    cy.get('#user-name').type('wrong_user');
    cy.get('#password').type('wrong_pass');
    cy.get('#login-button').click();
    cy.get('[data-test="error"]').should('be.visible');
  });

  it('TC-003: campos vacíos', () => {
    cy.get('#login-button').click();
    cy.get('[data-test="error"]').should('be.visible');
  });

  it('TC-004: usuario bloqueado', () => {
    cy.get('#user-name').type('locked_out_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
    cy.get('[data-test="error"]').should('contain', 'locked out');
  });

});
