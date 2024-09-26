import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "sqlite",
  schema: "src/db/schema/schema.ts",
  out: "./drizzle",
  dbCredentials: {
    url: "src/db/database.db",                
  },
});
