/// <reference types="cypress" />

describe('Homepage Test', () => {
  it('Visits the Wanderly homepage', () => {
    cy.visit('http://localhost:5173/project2/');

    //Check if the home page contains the correct elements
    cy.contains('Wanderly').should('be.visible');
    cy.contains('Discover').should('be.visible');
    cy.contains('Explore').should('be.visible');
    cy.contains('Globus').should('be.visible');
    cy.contains('Login').should('be.visible');
    cy.contains('Profile').should('not.exist');
    cy.contains('Logout').should('not.exist');
  });

  it('Checks if globus button works', () => {
    cy.visit('http://localhost:5173/project2/');
    cy.contains('Globus').click();
    cy.url().should('include', '/globe');
  });

  it('Checks if login button works', () => {
    cy.visit('/');
    cy.contains('Login').click();
    cy.url().should('include', '/login');
  });

  it('Checks if Explore button works', () => {
    cy.visit('/');
    cy.contains('Discover').click();

    // Check that the y position has been changed
    cy.window().then(($window) => {
      expect($window.scrollY).to.be.closeTo(200, 50);
    });
  });

  it('Search for Tokyo', () => {
    cy.visit('/');

    // type in search bar
    cy.get('[data-testid="desktop-header"] > .file\\:border-0').type('tokyo');
    cy.contains('Tokyo');
    cy.contains('Japan');
    cy.get('[data-cy="Tokyo-button"]').click();
    cy.url().should('include', '/Tokyo');
  });

  it('Filter by continent: Africa', () => {
    cy.visit('/');
    cy.contains('Filters').click();
    cy.contains('Select Continent').click();
    cy.contains('Africa').click();
    cy.contains('Apply filters').click();
    cy.contains('Cairo');
    cy.contains('Cape Town');
    cy.contains('Lagos');
    cy.contains('Manila').should('not.exist');
  });

  it('Sort from Z to A', () => {
    cy.visit('/');
    cy.contains('Sort By').click();
    cy.contains('Z to A').click();

    cy.get('[data-cy="Vienna"] h2')
      .should('be.visible')
      .then(($h2Component1) => {
        cy.get('[data-cy="Ubud"] h2')
          .should('be.visible')
          .then(($h2Component2) => {
            // Check if the first card title is to the left of the second card title
            const component1Left = $h2Component1[0].getBoundingClientRect().left;
            const component2Left = $h2Component2[0].getBoundingClientRect().left;
            expect(component1Left).to.be.lessThan(component2Left);
          });
      });
  });
});
