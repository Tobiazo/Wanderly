describe('The Login Page', () => {
  // beforeEach(() => {
  //   // reset and seed the database prior to every test
  //    cy.exec('npx db reset && npm run prisma:seed')
  // })

  it('Login with correct username should log in and have corresponding cookie', function () {
    cy.visit('/login');
    const username = 'Test Testersen';

    cy.get('input[name=username]').type(`${username}{enter}`);

    // we should be redirected to /
    cy.url().should('include', '/');

    // our auth cookie should be present
    cy.getCookie('auth_session').should('exist');

    // UI should reflect this user being logged in
    cy.contains('Profile').should('be.visible').click();
    cy.contains('Welcome back, Test Testersen!').should('be.visible');
  });
  it('Login with empty username should fail', function () {
    cy.visit('/login');
    const username = '';
    cy.get('input[name=username]').type(`${username}{enter}`);

    // Should not be redirected
    cy.url().should('include', '/login');

    // Error message should be visible
    cy.contains('Username must be at least 2 characters.').should('be.visible');
  });
  it('Login with invalid username should fail', function () {
    cy.visit('/login');
    const username = 'T';
    cy.get('input[name=username]').type(`${username}{enter}`);

    // Should not be redirected
    cy.url().should('include', '/login');

    // Error message should be visible
    cy.contains('Username must be at least 2 characters.').should('be.visible');
  });
});
