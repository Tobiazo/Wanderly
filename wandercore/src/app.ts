import express from 'express';
import { createHandler } from 'graphql-http/lib/use/express'; 
import schema from '@/graphql/schema';  
import dbService from '@/db';  

const app = express();


app.use('/graphql', createHandler({
  schema: schema,    
}));


const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}/graphql`);
});
