import { drizzle } from 'drizzle-orm-sqlite/better-sqlite3';
import { migrate } from "drizzle-orm-sqlite/better-sqlite3/migrator";
import Database from 'better-sqlite3';

const db = new Database('database.db');
const dbService = drizzle(db);
migrate(dbService, {migrationsFolder: "drizzle"});

export default dbService;
