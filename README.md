Technologies Used
JavaScript (ES6)
Cypress
Node.js
npm
HTML & CSS
Git & GitHub
Framework Features
End-to-End (E2E) UI Automation
Cypress Test Runner
Automatic Waits and Retry Mechanism
Element Assertions
Alias Usage for Reusable Elements
Form Validation
Radio Button and Checkbox Testing
Navigation Testing
Toast Notification Validation
Clean and Modular Test Structure
Automated Test Scenarios
Scenario 1 – Form Layout Validation

This test validates the Horizontal Form under the Forms → Form Layouts section.

Test Steps
Launch the Dashboard application.
Navigate to Forms → Form Layouts.
Locate the Horizontal Form.
Enter an email address.
Enter a password.
Select the Remember Me checkbox.
Verify the Sign in button is visible.
Validate the button using the data-cy attribute.
Scenario 2 – Radio Button Validation

This test verifies the behavior of radio buttons under the Using the Grid section.

Test Steps
Navigate to Forms → Form Layouts.
Locate the Using the Grid form.
Select the first radio button.
Select the second radio button.
Verify the first radio button is deselected.
Verify the third radio button is disabled.
Scenario 3 – Toastr and Checkbox Validation

This test validates toast notifications and checkbox interactions.

Test Steps
Navigate to Modal & Overlays → Toastr.
Open the Toaster Configuration page.
Click the Show a Toaster button.
Select all available checkboxes.
Uncheck the second checkbox.
Verify that the second checkbox is no longer selected.
Project Structure
Dashboard-Cypress-Automation/
│
├── cypress
│   ├── e2e
│   │   └── dashboard.cy.js
│   ├── fixtures
│   ├── support
│   └── screenshots
│
├── cypress.config.js
├── package.json
└── README.md
Prerequisites
Node.js (v16 or later)
npm
Cypress
Dashboard application running locally (http://localhost:4200)
Installation

Clone the repository:

git clone <repository-url>

Install project dependencies:

npm install
Running the Tests

Open the Cypress Test Runner:

npx cypress open

Run the tests in headless mode:

npx cypress run
Test Coverage
Application launch validation
Navigation menu verification
Form input validation
Button verification
Checkbox interactions
Radio button validation
Toast notification testing
UI element assertions
End-to-End workflow validation
Learning Outcomes

This project demonstrates how to use Cypress to automate modern web applications by validating user interactions, navigation, forms, radio buttons, checkboxes, and toast notifications. It highlights Cypress features such as automatic waiting, built-in assertions, aliases, and a clean, maintainable test structure for reliable end-to-end testing.
