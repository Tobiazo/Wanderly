import { text, real, integer, sqliteTable } from "drizzle-orm/sqlite-core";

const city =  sqliteTable('city', {
  name: text('name').notNull().unique(),        
  lat: real('lat').notNull(),          
  long: real('long').notNull(),        
  inhabitants: integer('inhabitants').notNull()
});

export default city;