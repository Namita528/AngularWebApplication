

describe('Dashboard Application E2E Tests', () => {

  // The beforeEach block is executed before each individual test case (it block)
    it('passes', () => {
      // This command visits the base URL which is set in the cypress.config.js file,
      // typically http://localhost:4200. We then navigate to the login page.
      cy.visit('http://localhost:4200');
  });

  // Detailed Scenario 1
  it('should navigate to form layouts, fill out the horizontal form, and validate elements', () => {
      // Step 1: Click on 'Forms' and 'Form Layouts' in the navigation menu
      // We use cy.contains() to locate the menu items by their text.
      cy.wait(2000); // Wait 2 seconds
    
     cy.get('nb-menu-item').contains('Forms').click();
     cy.get('nb-menu-item').contains('Form Layouts').click();

      // Step 2: Navigate to the 'Horizontal form' section
      // We can find the card title to scope our next commands
      cy.wait(2000); // Wait 2 seconds
      cy.get('nb-card-header').contains('Horizontal form').parents('nb-card').as('horizontalForm');

      // Step 3: Inspect the email input field and type text
      // We find the input within our aliased horizontal form and type into it.
      cy.wait(2000); // Wait 2 seconds
      cy.get('@horizontalForm').find('input[placeholder="Email"]').type('test.user@example.com');

      // Step 4: Inspect the password input field and type text
      // We find the input within our aliased horizontal form and type into it.
      cy.wait(2000); // Wait 2 seconds
      cy.get('@horizontalForm').find('input[placeholder="Password"]').type('secret-password');

      // Step 5: Click on the checkbox
      // We find the checkbox within our aliased form and force a check.
      cy.wait(2000); // Wait 2 seconds
      cy.get('@horizontalForm').find('span.text-semi-bold').contains('Remember me').parent().find('input[type="checkbox"]').check({ force: true });

      // Step 6: Use Cypress Assertion to validate the form contains a button with the name Sign in
      // We use the alias to make sure we are checking within the correct form.
      cy.wait(2000); // Wait 2 seconds
      cy.get('@horizontalForm').find('button').contains('Sign in').should('be.visible');

      // Step 7: Inspect the button using the new data attribute and click it
      // This command looks for any element with the attribute data-cy set to "signInButton".
      cy.wait(2000); // Wait 2 seconds
  
      cy.get('[data-cy="signInButton"]').should('have.text', 'Sign in');

      // Optional: Add a final assertion to ensure the login or form submission worked
      // This might redirect you, or show a success message.
      // For this scenario, we can't test a real login, but we can assert the URL has changed or an alert appears.
  });

  // Detailed Scenario 2: Test case for radio buttons
  it('should navigate to Form Layouts and interact with radio buttons', () => {
      // Navigate to the correct page
      cy.wait(2000); // Wait 2 seconds
      cy.get('nb-menu-item').contains('Forms').click();
      cy.wait(2000); // Wait 2 seconds
      cy.get('nb-menu-item').contains('Form Layouts').click();

      // Find the "Using the Grid" card to scope our search
      cy.wait(2000); // Wait 2 seconds
      cy.get('nb-card-header').contains('Using the Grid').parents('nb-card').as('gridForm');

      // Step 1: Find all three radio buttons under the form
      cy.wait(2000); // Wait 2 seconds
      cy.get('@gridForm').find('nb-radio').as('radioButtons');

      // Step 2: Inspect and click the first radio button
      cy.get('@radioButtons').eq(0)
          .should('not.be.disabled') // Check if it is enabled
          .click();

      // Step 3: Inspect and click the second radio button
      cy.get('@radioButtons').eq(1)
          .should('not.be.disabled') // Check if it is enabled
          .click();

      // Step 4: Validate that radio button 1 is no longer selected
      // We check the native input element for its 'checked' status
      cy.get('@radioButtons').eq(0).find('input').should('not.be.checked');

      // Step 5: Validate that radio button 3 is disabled
      cy.get('@radioButtons').eq(2).find('input').should('be.disabled');
  });
  
  // Detailed Scenario 3: Test case for toasters and checkboxes
  it('should navigate to toasters and interact with checkboxes', () => {
    // Step 1: Navigate to 'Modal & Overlays' and then to 'Toastr'
    cy.get('nb-menu-item').contains('Modal & Overlays').click();
    cy.get('nb-menu-item').contains('Toastr').click();

    // Step 2: Click the 'Show a Toaster' button
    cy.get('nb-card-header').contains('Toaster Configuration').parents('nb-card').as('toasterCard');
    cy.get('@toasterCard').find('button').contains('Show a Toaster').click();

    // Step 3: Find all three checkboxes and select them using the .check() method
    cy.get('@toasterCard').find('span.text-semi-bold').parent().find('[type="checkbox"]').as('checkboxes');
    cy.get('@checkboxes').check();

    // Step 4: Click on only the second checkbox using the .click() method to uncheck it
    cy.get('@checkboxes').eq(1).click();

    // Step 5: Assert that the second checkbox is now unchecked
    cy.get('@checkboxes').eq(1).should('not.be.checked');
  });
});