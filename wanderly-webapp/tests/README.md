# Tests

We are using [Testing Library](https://testing-library.com/docs/react-testing-library/intro/) and [Vitest](https://vitest.dev/) to write our component tests. These tools allow us to test components in isolation, ensuring that they behave as expected.

We are using [Cypress](https://www.cypress.io/) for our End to End (E2E) tests. Cypress is a next generation front end testing tool built for the modern web. Cypress allows us to test the entire application flow, simulating real user interactions across multiple components, quickly and easily. Cypress also includes a very useful interactive testing tool.
These tests are the most important, as they show that everything works, and together.

### Running the Tests

1. Make sure the backend server is running. From the **wandercore** folder run (Node version 22)

   ```bash
   npm run dev
   ```

2. Make sure the development server is running. Open another From the **wanderly-webapp** folder run

   ```bash
   npm run dev
   ```

3. Open yet another terminal window and run the following command:
   ```bash
   npm run tests
   ```

## Challenges

Writing the component tests proved to be more challenging than anticipated. Some of the shadcn components we utilise are not easily reached by vitest and more time than expected and desired had to be used to find workarounds for this. This has made and is making component tests difficult.

We have had no significant challenges writing E2E tests. Rather we found writing E2E test with cypress to be easy and intuitive, and recommend it strongly

## Testing Choices

### Component Testing vs End-to-End Testing

Over the course of developing and testing our application, we made a deliberate decision to spend more time focusing on E2E tests rather than on component tests. While component testing offers valuable insights into the behavior of individual units, we believe E2E testing provides a more better approach to ensure the experience is right for the user.

E2E tests are designed to mimic how an actual user interacts with the application This gives us confidence that all pieces of the application — from the frontend to the backend — work together seamlessly. Given that our application has many moving parts, such as fetching data from APIs, updating the UI, and managing state across multiple components, E2E tests provide the most realistic and comprehensive picture of how the app will behave in a live environment.

In contrast, component tests focus on isolated units, which often misses out on interactions between components and the full system. While individual components may function as expected in isolation, there can still be integration issues or unexpected behavior when they work together. E2E testing allows us to catch these issues before they reach production.

Using mocking in our components that integrate with redux proved to be difficult. Redux themselves also recommend using E2E tests. We are aware of various packages such as [redux mock store](https://github.com/reduxjs/redux-mock-store?tab=readme-ov-file), however, these are deprecated and not recommended by the redux team.

These are the main reasons we chose to prioritize E2E testing.
