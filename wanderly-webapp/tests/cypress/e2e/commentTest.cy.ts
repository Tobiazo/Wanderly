/// <reference types="cypress" />

describe('Comment tests', () => {
  const commentText = 'This is a test comment.';
  const updatedCommentText = 'This is an updated test comment.';
  const ratingValue = 5;
  const updatedRatingValue = 4;

  it('Adds, edits, and deletes a comment', () => {
    // Navigate to the login page and log in
    cy.visit('/login');
    cy.get('input[name="username"]').type('DefaultUser');
    cy.get('button[type="submit"]').click();

    // Ensure redirection to home
    cy.url().should('include', '/');
    cy.contains('Home').should('be.visible');

    // Navigate to the Amsterdam page
    cy.visit('/Amsterdam');
    cy.url().should('include', '/Amsterdam');
    cy.contains('Amsterdam').should('be.visible');

    // Write a comment
    cy.get('textarea[name="description"]').type(commentText);

    // Click the correct rating star
    cy.get('label')
      .eq(ratingValue - 1)
      .find('svg')
      .click();

    // Submit the comment
    cy.get('button[type="submit"]').contains('Submit').click();

    // Verify the comment exists
    cy.contains(commentText).should('be.visible');
    cy.contains('DefaultUser').should('be.visible');

    // Edit the comment
    cy.get('button[title="edit"]').click();
    cy.get('textarea[name="description"]').clear().type(updatedCommentText);
    cy.get('label')
      .eq(updatedRatingValue - 1)
      .find('svg')
      .click();
    cy.get('button[type="submit"]').click();

    // Verify the updated comment exists
    cy.contains(updatedCommentText).should('be.visible');
    cy.contains('DefaultUser').should('be.visible');

    // Delete the comment
    cy.get('button[title="delete"]').click();

    // Verify the comment is removed
    cy.contains(updatedCommentText).should('not.exist');
  });
});
