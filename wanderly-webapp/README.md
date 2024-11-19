# Wanderly-WebApp

## Webapp Setup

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

Here are our thoughts on the design choices we made for delivery 1, 2 and 3, and our justifications for the choices of technologies.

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

## Other concerns

We are aware of a warning message in the console saying "three.js was imported more than once". This is due to a library we are using which probably have some improvements to be made, however, we are unable to resolve this issue without remaking the package from scratch.

## Authentication

As per request of the teachergroup (fagstab) at ED we have tried to implement a login demanding the least amount of work for you. When logging in, type in your name and an account will be created for you. In reality, the form sending in the credentials has a default password. When the login mutation is hit, a user will be created if there no existing user. For more information see [Wandercore docs](/wandercore/README.md#lucia-auth). In a real production, a user should be able to enter their own password and a user should not be created from the login page. All of this is implemented, as the password input DOM is simply hidden. Simply remove this, and set the default to en empty string to see a complete loginpage.

Furthermore, the signup link is purposely disabled, as it is not necessary with this build. However if you go to **/signup** you will find a signup form hitting a different mutation creating a user or throwing an error when a user already exists.

We wanted to create a real authentication flow, making it as close as possible to a real production.
For our next iteration we want to focus on perfecting what we already have, instead of creating new cool features. Firstly we want to improve the Globus page so that it is more responsive and is filtered on "Visited" and "WantToVisit". Secondly we want to add more interesting information and polish the profile page for user.

## Testing

See [Test Documentation](/wanderly-webapp/tests/README.md)
