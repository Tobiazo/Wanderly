/// <reference types="cypress" />

describe('Profile Tests', () => {
    beforeEach(() => {
        cy.login('Test Testersen');
    });
    it('Visit profile page', () => {
        cy.visit('/profile');
        cy.contains('Welcome back, Test Testersen!').should('be.visible');
    });
    it('Add visited country', () => {
        cy.get('[data-cy="Amsterdam-button"]').click();
        cy.contains('Amsterdam').should('be.visible');
        cy.contains('Visited').should('be.visible').click();
        cy.visit('/profile');
        cy.contains('Total Countries Visited: 1').should('be.visible');

        // Remove visited country
        cy.contains('Home').click();
        cy.get('[data-cy="Amsterdam-button"]').click();
        cy.contains('Amsterdam').should('be.visible');
        cy.contains('Visited').should('be.visible').click();
    });
  });
  