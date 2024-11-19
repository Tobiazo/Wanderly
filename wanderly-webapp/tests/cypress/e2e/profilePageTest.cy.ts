/// <reference types="cypress" />

describe('Profile Tests', () => {
  it('Visit profile page', () => {
    // Log in and navigate to the profile page
    cy.visit('/login');
    cy.get('input[name="username"]').type('DefaultUser');
    cy.get('button[type="submit"]').click();

    // Wait for the redirection to /home and ensure it's loaded
    cy.url().should('include', '/');
    cy.contains('Home').should('be.visible');

    // Navigate to the profile page
    cy.contains('Profile').click();
    cy.url().should('include', '/profile'); // Ensure navigation to profile
    //Check that it contains the correct elements
    cy.contains('Welcome back, DefaultUser!').should('be.visible');
    cy.contains('Want to visit:').should('be.visible');
    cy.contains('These are all cities you want to visit').should('be.visible');
    cy.contains('Visited cities:').should('be.visible');
    cy.contains('These are all the cities you have visited').should('be.visible');
  });

  it('Add and remove visited cities', () => {
    // Log in and navigate to home page
    cy.visit('/login');
    cy.get('input[name="username"]').type('DefaultUser');
    cy.get('button[type="submit"]').click();

    // Wait for the redirection to /home
    cy.url().should('include', '/');
    cy.contains('Home').should('be.visible');

    // Add a visited country
    cy.get('[data-cy="Amsterdam-button"]').click();
    cy.contains('Amsterdam').should('be.visible');
    cy.contains('Visited').should('be.visible').click();
    cy.wait(5000);
    // Navigate to the profile page to verify the visited country
    cy.contains('Profile').click();
    cy.url().should('include', '/profile');
    cy.contains('Countries Visited: 1').should('be.visible');

    //Add another visited city
    cy.get('[data-cy="Beijing-button"]').click();
    cy.contains('Beijing').should('be.visible');
    cy.contains('Visited').should('be.visible').click();
    cy.visit('/profile');
    cy.contains('Your visited countries: 2').should('be.visible');

    // Remove the visited cities
    cy.contains('Home').click(); // Navigate back to the home page
    cy.url().should('include', '/');
    cy.get('[data-cy="Amsterdam-button"]').click();
    cy.contains('Visited').should('be.visible').click();

    cy.contains('Home').click(); // Navigate back to the home page
    cy.url().should('include', '/');
    cy.get('[data-cy="Beijing-button"]').click();
    cy.contains('Visited').should('be.visible').click();

    // Navigate back to the profile page to verify the removal
    cy.contains('Profile').click();
    cy.url().should('include', '/profile');
    cy.contains('Countries Visited: 0').should('be.visible');
  });
});
