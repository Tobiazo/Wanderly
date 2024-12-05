# Wanderly

![App frontpage](/media/docs/frontPageLight.png)

Wanderly is an app designed to help people discover new locations, and collect visited ones. The **front-end** is written in react/typescript with vite, and the **backend** is built using express, typescript, prisma, and serves a graphQL api.

[Link to project:](http://it2810-01.idi.ntnu.no/project2/)
<http://it2810-01.idi.ntnu.no/project2/>

## Table of Contents

- [Getting Started - Requirements](#getting-started---requirements)
- [Overview](#overview)
- [Creating Wanderly](#creating-wanderly)
- [Design](#design)
- [Sustainabilty](#sustainabilty)
- [Accessibility](#accessibility)
- [Project Management](#project-management)
- [Challenges and improvements](#challenges-and-improvements)
- [Reflection](#reflection)
- [Further Reading](#further-reading)

## Getting Started - Requirements

**Node Version**: `22`  
**Package Manager**: `npm`

**Docker** is provided to run the database. Ensure you have docker and docker-compose [installed](https://docs.docker.com/engine/install/).

Alternatively you can install mariadb in some other way. If you choose this alternative, make sure to change the enviroment variables appropriately.

The provided docker-compose file is only to be used in development enviroments. Make sure to create your own enviroment file if you are deploying to a production enviroment.

---

### WebApp Setup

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

5. To ensure code quality, run **eslint** and **prettier** with:

   ```bash
   npm run lint
   ```

---

### Core Setup

To set up the core backend:

1. Navigate to the core directory:

   ```bash
   cd wandercore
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

4. Start the database:

   ```bash
   docker compose up -d
   ```

5. Migrate the database:

   ```bash
   npm run prisma:migrate
   ```

6. Seed the database with dummy data:

   ```bash
   npm run prisma:seed
   ```

7. Run the backend server:

   ```bash
   npm run dev
   ```

   The backend will be running on **port 3001**.

## Overview

### Features :earth_americas:

**Exploration:** Explore our (currently limited) library of destination in the world. Here are some of the features available when exploring:

- **Search:** :mag_right: A user can search for both country and city name, but also a fulltext search. This means the user can search within the description of a city. If a user wants to visit a city known for "beer" the user can simply search for it and get results like "Munich".

- **Filter Cities by:** A user can filter cities by continents:earth_asia:
- **Sort Cities By:** Users can sort cities based on:
  - Continent   :earth_africa:
  - Population  :two_women_holding_hands:
  - Lexicographical :arrow_up:

- Get immediate response on **amount of results** for the given Selection :zap:

**Destination details page**: If you want to get more information about a city, you can simply press the "Explore" button

**Personal Account:** Creating an account is possible by typing in a username (no password is needed, to make it easier for testing) on the login page. An account allows the user to:

- Save cities they want to visit :heart:
- Save cities they have visited :white_check_mark:
- Write reviews for cities :star:
- A Personal account also gives the user access to a personal page with collected statistics about the user, like a scratchmap over visitied countries :bar_chart:

**Globe:** We have created a globus page where users can see the distances from a home position (currently Oslo) to any registered city or a city the user wants to visit

**User Experience oriented Design:**

- Fully responisve design for all screens :iphone:
- Dark and Light mode :first_quarter_moon:
- Infinite Scroll for enjoyable exploration :scroll:
- Two differents exploration views :twisted_rightwards_arrows:

### Pages

#### Home page

Our home page is a simple landing page where the user can navigate to the other parts of the website

| ![frontpage Light](/media/docs/frontPageLight.png) | ![frontpage Dark](/media/docs/frontPageDark.png) |
|-----------------------|-----------------------|

#### Explore Section

In the explore section, which resides below the home page, the user can explore travel destinations through an interactive infinite scroll view. More destinations are loading on demand when the user scrolls down.

As mentioned in the features, a user can change the content by doing a selection.

There are two different versions of the view the user can choose between. A gridview with images or a listview with images and a description

##### Grid View

| ![Explore Ligth](/media/docs/exploreLight.png) | ![Explore Dark](/media/docs/exploreDark.png) |
|-----------------------|-----------------------|

##### List View

| ![Explore List Light](/media/docs/exploreListLight.png) | ![Explore List Dark](/media/docs/exploreListDark.png) |
|-----------------------|-----------------------|

#### Details page

There is a details page for every destination where more information about the destination is provided as well as user inputed comments and reviews about the destination.

| ![Details Light](/media/docs/detailsPageLight.png) | ![Details Dark](/media/docs/detailsPageDark.png) |
|-----------------------|-----------------------|

#### Login page

| ![Login Light](/media/docs/loginPageLight.png) | ![Login Dark](/media/docs/loginPageDark.png) |
|-----------------------|-----------------------|

#### Profile page

The profile page contains all registered information about the user. There is statistics about places visited, amount of countries visited, places the user wants to visit and a scratchmap with all the countries the user has visited scratched off.

| ![Profile Light](/media/docs/profilePageLight.png) | ![Profile Dark](/media/docs/profilePageDark.png) |
|-----------------------|-----------------------|

#### Globus page

The globus page contains an interactive globe where the user can check out the travel times from the home position to any desired destination.

| ![Globus Light](/media/docs/globusPageLight.png) | ![Globus Dark](/media/docs/globusPageDark.png) |
|-----------------------|-----------------------|

## Creating Wanderly

### Idea

Wanderly was created from an idea of a tool we’d love to use ourselves. We envisioned a platform that blends travel inspiration with practical details, making exploration engaging and accessible.

## Project Management

We created issues and linked PRs to them, ensuring traceability and clear objectives. Tasks were delegated based on each member’s strengths. We established clear milestones and assigned issues to them, making it easier to track our progress through each milestone.

### Meetings

We held weekly meetings for collaboration and alignment, adding extra sessions as deadlines approached. These sessions allowed us to address blockers early and adapt our roadmap as needed. By working consistently throughout each sprint, we ensured steady progress and avoided last-minute rushes. This approach also strengthened our collaboration, as it kept us on the same page and made it easier to communicate throughout the sprint.

## Design

In the very beginning of our project the group sat down and began with a "crazy eights" brainstorming session to rapidly explore design ideas. This method allowed us to create and iterate on diverse concepts, which we then refined into our final design.

At the start of each sprint, we dedicated time to brainstorming and reviewing the product, offering collective feedback on how we could improve the design. This ensured that we remained focused on the appearance of the application and continuously identified areas for improvement.

## Sustainabilty

We are using Redux as a state management tool, which lets us do less requests, and store the data we are fetching.
This results in less data transmitted overall, and less energy required to run the servers. Additionally, images are bundled as static files and pre-compressed using WEBP compression, reducing energy-costs further.

Pagination supports sustainability by reducing the computational and energy resources needed to process and transmit large datasets. By delivering only small, relevant chunks of data at a time, it minimizes server load, network bandwidth usage, and client-side processing. This efficiency helps lower energy consumption, contributing to a more sustainable digital ecosystem.

We have also used tailwind-css and reusable components to reduce the size of the code and style. This reduces the bundle package thus further reducing unneccesary data-requests.

Filters and sorting are saved in session-storage to avoid more fetch requests than necessary.

## Accessibility

According to chrome's accessibility tests we are scoring 100/100 on accessibility. We are using a combination of aria-labels and title to ensure the website is functional on screen-readers as well. We are also using a variety of css selectors to ensure the website works on smaller viewports. Additionally we have implemented a hamburger menu, and changed the grid-display on mobile to ensure it works smooth.

![Lighthouse Score](/media/docs/lighthouseScore.png)
The best practices score is affected by the app being hosted on a VM using http instead of https

## Challenges and improvements

If we were to continue developing this product, we would focus more on expanding the filtering options. Since our data didn’t provide many filtering criteria, and we didn’t want to invest time adding more data, we kept the filtering options simple. Given more time, we could have either searched for a different data API with more comprehensive information or implemented the data ourselves. This would have allowed us to add features like tags for each city (e.g., "beach," "warm"), providing users with more filtering options.

## Reflection

We are satisfied with our result and proud of the product we have made. In the end, we successfully improved all the areas we aimed to address from Sprints 1, 2 and 3 and even implemented more features than we initially anticipated.

### Roadmap

&check; Frontpage with typewriter effect

&check; Grid display of locations

&check; Interactive globe with markers and trajectories

&check; Mobile adaptive CSS

&check; Login

&check; Detail page about cities

&check; Comments and reviews

&check; "Your" page with favorite locations

&check; Globe that filters on every city and "Want to Visit"

&check; Improve detail page about cities

&check; Improve "Profile" page with favorite locations

&check; Tests

## Further Reading

You can read more about the modules in the README.md file in each module. For documentaions about tech choices and justifications see the backend (wandercore) and frontend(wanderly-webapp) READMEs.

- wandercore documentation: [README.md](/wandercore/README.md)

- wanderly-webapp documentation: [README.md](/wanderly-webapp/README.md)
