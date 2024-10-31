/// <reference types="cypress" />

describe('Globus Test', () => {
    it('Visits the Wanderly Globus page', () => {
      cy.visit('http://localhost:5173/project2/globe')
      cy.contains('Globus').click()
      cy.url().should('include', '/globe')
      cy.contains('Select Destination') 
    })
  })