import express from 'express';
import { createHandler } from 'graphql-http/lib/use/express'; 
import schema from './schema'; 
import { drizzleDb } from './database'; 

const app = express();

app.use('/graphql', createHandler({
  schema: schema,  

}));


app.listen(4000, async () => {
  await drizzleDb.connect();  
  console.log(`Server running on http://localhost:4000/graphql`);
});
