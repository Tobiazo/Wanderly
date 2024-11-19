# Wanderly

[Link to project:](http://it2810-01.idi.ntnu.no/project2/)
<http://it2810-01.idi.ntnu.no/project2/>

![App frontpage](frontpage.png)

Wanderly is an app designed to help people discover new locations, and collect visited ones.

The front-end is written in react/typescript with vite, and the backend is built using express, typescript, prisma, and serves a graphQL api.

## Getting Started - Requirements

**Node Version**: `22`  
**Package Manager**: `npm`

**Docker** is provided to run the database. Ensure you have docker and docker-compose [installed](https://docs.docker.com/engine/install/).

Alternatively you can install mariadb in some other way. If you choose this alternative, make sure to change the enviroment variables appropriately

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

---

## Creating Wanderly

### Idea

Wanderly was created from an idea of a tool we’d love to use ourselves. We envisioned a platform that blends travel inspiration with practical details, making exploration engaging and accessible.

### Design

We began with a "crazy eights" brainstorming session to rapidly explore design ideas. This method allowed us to create and iterate on diverse concepts, which we then refined into our final design. This is also a method we have used throughout the project to brainstorm on further ideas and new features.

### Project Management

We created issues and linked PRs to them, ensuring traceability and clear objectives. Tasks were delegated based on each member’s strengths.

### Meetings

We held weekly meetings for collaboration and alignment, adding extra sessions as deadlines approached. These sessions allowed us to address blockers early and adapt our roadmap as needed.

### Challenges and improvements

For our next iteration we want to focus on improving our existing work and thoroughly test our application. Also we want to be more proactive on reviewing and merging pull requests to avoid large merge conflict.

### Reflection

Overall, we're proud of our progress. For the next sprint, we’ll focus on cleaning up our code base, implementing more testing, and work on our received feedback. Most importantly we want to make sure that what we have made so far, is "perfect" instead of implementing a bunch of new features.

### Roadmap

&check; Frontpage with typewriter effect

&check; Grid display of locations

&check; Interactive globe with markers and trajectories

&check; Mobile adaptive CSS

&check; Login

&check; Detail page about cities

&cross; Comments and reviews

&check; "Your" page with favorite locations

&cross; Globe that filters on "Visited" and "Want to Visit"

&cross; Improve detail page about cities

&cross; Improve "Your" page with favorite locations

&cross; (Tests)

## Further Reading

You can read more about the modules in the README.md file in each module. For documentaions about tech choices and justifications see the backend (wandercore) and frontend(wanderly-webapp) READMEs.

- wandercore documentation: [README.md](/wandercore/README.md)

- wanderly-webapp documentation: [README.md](/wanderly-webapp/README.md)

## Sustainabilty

We are using Redux as a state management tool, which lets us do less requests, and store the data we are fetching.
This results in less data transmitted overall, and less energy required to run the servers.
Additionally, images are bundled as static files and pre-compressed using JPG compression, reducing energy-costs further.

## Accessibility

According to chrome's accessibility tests we are scoring 100/100 on accessibility. We are using a combination of aria-labels and title to ensure the website is functional on screen-readers as well. We are also using a variety of css selectors to ensure the website works on smaller viewports. Additionally we have implemented a hamburger menu, and changed the grid-display on mobile to ensure it works smooth.
