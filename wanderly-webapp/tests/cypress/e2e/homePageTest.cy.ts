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
  it('Search for Tokyo and press Explore on Tokyo', () => {
    cy.visit('http://localhost:5173/project2/');
    cy.contains('Explore').click();
    cy.get('[data-testid="desktop-header"] > .file\\:border-0').type('tokyo');
    cy.contains('Tokyo');
    cy.contains('Japan');
    cy.get('[data-cy="Tokyo"]').click();
    cy.contains('Tokyo');
    cy.contains('Facts');
    cy.contains('Latitude: 35.');
    cy.contains('Longitude: 139.');
    cy.contains('About Tokyo');
    cy.contains(
      'Tokyo, the bustling capital of Japan, is known for its blend of modernity and tradition. It hosts famous landmarks such as the Tokyo Tower, Senso-ji Temple, and the Imperial Palace. Tokyo is also a global financial center and renowned for its world-class cuisine, vibrant fashion scene, and advanced technology',
    );
    cy.get('div.z-30 > .inline-flex').click();
  });
});
