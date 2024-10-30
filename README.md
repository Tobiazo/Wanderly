# Wanderly

![App frontpage](app.png)

Wanderly is an app designed to help people discover new locations, and collect visited ones.

The front-end is written in react/typescript with vite, and the backend is built using express, typescript, prisma, and serves a graphQL api.

## Roadmap:

&check; Frontpage with typewriter effect

&check; Grid display of locations

&check; Interactive globe with markers and trajectories

&cross; Mobile adaptive CSS

&cross; Login

&cross; Detail page about cities

&cross; Comments and reviews

&cross; "Your" page with favorite locations

&cross; (Tests)

## Getting Started - Requirements

**Node Version**: `22`  
**Package Manager**: `npm`

**Docker** is provided to run the database. Ensure you have docker and docker-compose installed: https://docs.docker.com/engine/install/

Alternatively you can install mariadb in some other way. If you choose this alternative, make sure to change the enviroment variables appropriately

The provided docker-compose file is only to be used in development enviroments. Make sure to create your own enviroment file if you are deploying to a production enviroment.

### Webapp Setup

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

---

### Core Setup

To set up the core backend:

1. Navigate to the core directory:

   ```bash
   cd wandercore
   ```

2. Install the necessary packages:

   ```bash
   npm install
   ```

3. Start the database:
   ```bash
   docker compose up -d
   ```
4. Migrate the database:

   ```bash
   npm run prisma:migrate
   ```

5. Seed the database with dummy data:

   ```bash
   npm run prisma:seed
   ```

6. Run the backend server:

   ```bash
   npm run dev
   ```

   The backend will be running on **port 4000**.

---

## Creating Wanderly

### Idea

Wanderly was created from an idea of a tool we’d love to use ourselves. We envisioned a platform that blends travel inspiration with practical details, making exploration engaging and accessible.

### Design

We began with a "crazy eights" brainstorming session to rapidly explore design ideas. This method allowed us to create and iterate on diverse concepts, which we then refined into our final design.

### Project Management

We created issues and linked PRs to them, ensuring traceability and clear objectives. Tasks were delegated based on each member’s strengths.

### Meetings

We held weekly meetings for collaboration and alignment, adding extra sessions as deadlines approached. These sessions allowed us to address blockers early and adapt our roadmap as needed.

### Challenges

Team members were occasionally unavailable due to vacations, which led to minor communication gaps. To address this in future sprints, we plan to ensure better task delegation and proactive updates when team availability changes.

### Reflection

Overall, we're proud of our progress. For the next sprint, we’ll focus on improving communication to ensure even smoother collaboration.

## Further Reading:

You can read more about the modules in the README.md file in each module. For documentaions about tech choices and justifications see the backend and frontend READMEs.

- wandercore documentation: [README.md](/wandercore/README.md)

- wanderly-webapp documentation: [README.md](/wanderly-webapp/README.md)
