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

## Getting Started

**Node Version**: `22`  
**Package Manager**: `npm`

---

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

3. Migrate the database:
    ```bash
    npm run prisma:migrate
    ```

3. Seed the database with dummy data:

    ```bash
    npm run prisma:seed
    ```

4. Run the backend server:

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

## Improvements
For the next iteration there are a few things we want to do to improve the design. Firstly we need to make a details page for each of the cards, so that the user can get more information about each destination.
Secondly we want to make the components used throughout the webapp more consistent. By this we mean that for example the buttons used throughout the webapp should be the same color, size and font.
For the next sprint we want to make the sort, search and filtering more intuitive, and see if we can make the globe more dynamic. Even though it is responsive, the user has to refresh the page if you change the view. We also want to make the globe more userfriendly, for example by making the geopoints more easy to read.

## Further Reading:

You can read more about the modules in the README.md file in each module. For documentaions about tech choices and justifications see the backend and frontend READMEs.

 - wandercore documentation: [README.md](/wandercore/README.md)

 - wanderly-webapp documentation: [README.md](/wanderly-webapp/README.md)



