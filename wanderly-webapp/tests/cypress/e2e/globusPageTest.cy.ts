/// <reference types="cypress" />

describe('Globus Test', () => {
  it('Visits the Wanderly Globus page', () => {
    cy.visit('http://localhost:5173/project2/globe');

    //Check if globus page contains the correct elements
    cy.contains('Globus').click();
    cy.contains('See how far it is to your favorite destinations');
    cy.contains('Home').should('be.visible');
    cy.contains('Profile').should('not.exist');
    cy.contains('Login').should('be.visible');
    cy.contains('Wanderly').should('be.visible');
    cy.contains('Logout').should('not.exist');
    cy.url().should('include', '/globe');
  });

  it('Check if login button works', () => {
    cy.visit('/globe');
    cy.contains('Login').click();
    cy.url().should('include', '/login');
  });

  it('Check if home button works', () => {
    cy.visit('/globe');
    cy.contains('Home').click();
    cy.url().should('include', '/');
    cy.contains('Discover').should('be.visible');
  });

  it('Check if select a city button works', () => {
    cy.visit('/globe');
    cy.contains('Select a city').click();
    cy.contains('Amsterdam');
    cy.contains('Beijing');
    cy.focused().type('{downarrow}{enter}');
    cy.contains('Oslo to Amsterdam').should('be.visible');
    cy.contains('Flight time from Oslo: 1h 1m').should('be.visible');
    cy.contains('Latitude: 52.3676').should('be.visible');
    cy.contains('Longitude: 4.9041').should('be.visible');
  });

  it('Check if read more works', () => {
    cy.visit('/globe');
    cy.contains('Select a city').click();
    cy.focused().type('{downarrow}{enter}');
    cy.contains('Read more').click();
    cy.contains('Facts');
  });

  it('Check functions when logged in', () => {
    cy.login('DefaultUser');
    //Check that added favorite city is added in globe list
    cy.visit('/');
    cy.get('[data-cy="Athens-button"]').click();
    cy.contains('Athens').should('be.visible');
    cy.contains('Want to visit').should('be.visible').click();

    cy.wait(5000);
    cy.visit('/globe');
    cy.contains('Select a city').click();
    cy.contains('Athens');

    cy.wait(5000);
    // Remove visited city
    cy.visit('/');
    cy.get('[data-cy="Athens-button"]').click();
    cy.contains('Athens').should('be.visible');
    cy.contains('Want to visit').should('be.visible').click();
  });
});
