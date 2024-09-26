import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "sqlite",
  out: "./drizzle",
  dbCredentials: {
    url: "src/db/database.db",                
  },
});
