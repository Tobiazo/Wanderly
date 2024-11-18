# Tests

As of now we have implemented some component and end to end tests

## Component Tests

We are using [Testing Library](https://testing-library.com/docs/react-testing-library/intro/) and [Vitest](https://vitest.dev/) to write our component tests. These tools allow us to test components in isolation, ensuring that they behave as expected.

### Running Component Tests

To run the component tests:

1. From the wanderly-webapp folder use the following command:
   ```bash
   npm run test
   ```

### Moving Forward

As of right now we only have tests for the majority of the GridView components. The plan moving forward is to write thorough tests for all the components where there is behaviour to test.

### Challenges

Writing the component tests we have right now has been more challenging than anticipated. Some of the shadcn components we utilise are not easily reached in the tests. This has made and is making component tests difficult. We also have not been able to properly mock Redux in our component tests. Therefore, as of delivery 2, we have 2 tests that do not run properly.

These are:

- `CityGrid.test.tsx`

  - Have not been able to properly mock redux

- `CityHeaderDesktop.test.tsx` (sort cities in descending order)
  - Unable to press the Sort By button

## End to End Tests

We are using [Cypress](https://www.cypress.io/) for our End to End tests. Cypress is a next generation front end testing tool built for the modern web. Cypress allows us to test the entire application flow, simulating real user interactions across multiple components, quickly and easily. Cypress also includes a very useful interactive testing tool.
These tests are the most important, as they show that everything works, and together.

### Running End to End Tests

To run the End-2-end tests:

1. Make sure the development server is running. From the wanderly-webapp folder run

   ```bash
   npm run dev

   ```

2. Make sure the backend server is running. From the wandercore folder run
   ```bash
   npm run dev
   ```
3. Open another terminal window and run the following command:
   ```bash
   npx cypress run
   ```

### Moving Forward

As of now we only have two end to end tests. Our plan moving forward is to expand upon these and create new tests such that we the E2E test cover close to all user interactions. We are expecting this to go fluidly.

### Challenges

We have had no significant challenges writing end to end tests.
