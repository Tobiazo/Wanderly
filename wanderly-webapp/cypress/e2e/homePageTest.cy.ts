/// <reference types="cypress" />

describe('Homepage Test', () => {
  it('Visits the Wanderly homepage', () => {
    cy.visit('http://localhost:5173/project2/');

    //Check if the home page contains the correct elements
    cy.contains('Wanderly');
    cy.contains('Discover');
    cy.contains('Explore');
    cy.contains('Globus');
    cy.contains('Login');
  });
  it('Checks if globus button works', () => {
    cy.visit('http://localhost:5173/project2/');

    //Click Globus button
    cy.contains('Globus').click();
    cy.url().should('include', '/globe');
  });
  it('Checks if login button works', () => {
    cy.visit('http://localhost:5173/project2/');

    //Click Login button
    cy.contains('Login').click();
    cy.url().should('include', '/login');
  });
  it('Checks if Explore button works', () => {
    cy.visit('http://localhost:5173/project2/');

    //Click Discover button
    cy.contains('Discover').click();
  });
  it('Search for tokyo and press Explore on Tokyo', () => {
    // Extend test with Cypress Studio
    cy.visit('http://localhost:5173/project2/');
    /* ==== Generated with Cypress Studio ==== */
    cy.get('.inline-flex > span').click();
    cy.get('.flex-row > .flex').type('Tokyo');
    cy.contains('Tokyo');
    cy.contains('Japan');
    cy.contains('Explore Tokyo');
    cy.get('[data-cy="Tokyo"]').click();
    cy.url().should('include', '/Tokyo');
    cy.contains('Back to homepage').click();
    /* ==== End Cypress Studio ==== */
  });
});
