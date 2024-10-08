# Wanderly

![App frontpage](app.png)

Wanderly is an app designed to help people discover new locations, and collect visited ones.

The front-end is written in react/typescript with vite, and the backend is built using express, typescript, prisma, and serves a graphQL api.

## Roadmap:

&check; Frontpage with typewriter effect

&check; Grid display of locations

&check; Interactive globe with markers and trajectories

&cross; Mobile adaptive CSS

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

3. Run the backend server:

    ```bash
    npm run dev
    ```

    The backend will be running on **port 4000**.

---

### Further Reading

You can read more about each part of our development process in [our documentation](/docs).



