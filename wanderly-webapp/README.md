# Wanderly-WebApp

### Webapp Setup

To begin working with the webapp, follow these steps:

1. Navigate to the webapp directory:

   ```bash
   cd wanderly-webapp
   ```

2. Check Node version: make sure you are using Node^20 

   ```bash
   nvm use 20
   or equivalent
   ```

3. Install the necessary packages:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

   Alternatively, you can build the project using:

   ```bash
   npm run build
   ```

## Frontend structure

## Design choices

Here are our thoughts on the design choices we made for delivery 1 and 2, and our justifications for the choices of technologies.

### shadcn

We chose to use shadcn for premade components. Shadcn has already implemented many of the components we wanted to utilise on the project. All the components used in the header of the gridview(Button, navbar, searchbar, drawer) are shadcn components directly. Utilising shadcn allows us to efficiently add adjustable components to our project. Generally speaking shadcn helps us streamline our development and maintain a high standard of design quality. Utilising a external library like shadcn, who has components that adhere to the best practices for accessiblilty, ensures that our application usable by as many people as possible.
We could alternatively have used other component libraries such as MUI or TailwindUI.

### luicide icons
We chose to use Lucide for icons because it is an open-source icon library, which have consistent styling and is easy to integrate. 

### Redux-Toolkit

We have chosen to use Redux as our state management tool. Redux is a state management library that helps maintain the application's state in a centralized store, making it accessible across different components. Redux Toolkit is an abstraction layer that simplifies Redux logic. 

- Redux-Toolkit documentation: [README.md](/wanderly-webapp/src/redux/README.md)

## Improvements

For our next iteration we want to focus on perfecting what we already have, instead of creating new cool features. Firstly we want to improve the Globus page so that it is more responsive and is filtered on "Visited" and "WantToVisit". Secondly we want to add more interesting information and polish the profile page for user. 

## Testing
see [Test Documentation](/wanderly-webapp/tests/README.md)