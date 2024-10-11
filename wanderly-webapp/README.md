# Wanderly-App

To begin working with the webapp, follow these steps:

1. Navigate to the webapp directory:

   ```bash
   cd wanderly-webapp
   ```

2. Install the necessary packages:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

   Alternatively, you can build the project using:

   ```bash
   npm run build
   ```

4. To ensure code quality, run **eslint** and **prettier** with:

   ```bash
   npm run lint
   ```

## Design choices

Here are our thoughts on the design choices we made for delivery 1, and our justifications for the choices of technologies.

### shadcn

We chose to use shadcn for premade components. Shadcn has already implemented many of the components we wanted to utilise on the project. All the components used in the header of the gridview(Button, navbar, searchbar, drawer) are shadcn components directly. Utilising shadcn allows us to efficiently add adjustable components to our project. Generally speaking shadcn helps us streamline our development and maintain a high standard of design quality. Utilising a external library like shadcn, who has components that adhere to the best practices for accessiblilty, ensures that our application usable by as many people as possible.
We could alternatively have used other component libraries such as MUI or TailwindUI.

### Redux-Toolkit

We have chosen to use Redux as our state management tool. As of know, Redux has not yet been implemented. It will be used for the next deliveries.

## Improvements

For the next iteration there are a few things we want to do to improve the design. Firstly we need to make a details page for each of the cards, so that the user can get more information about each destination.
Secondly we want to make the components used throughout the webapp more consistent. By this we mean that for example the buttons used throughout the webapp should be the same color, size and font.
For the next sprint we want to make the sort, search and filtering more intuitive, and see if we can make the globe more dynamic. Even though it is responsive, the user has to refresh the page if you change the view. We also want to make the globe more userfriendly, for example by making the geopoints more easy to read.
