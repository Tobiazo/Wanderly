import express from 'express';
import { createHandler } from 'graphql-http/lib/use/express';
import { schema } from '@/graphql';
import cors from 'cors';

const app = express();

app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true,
  })
);

app.all(
  '/graphql',
  createHandler({
    schema: schema,
    context: (req, params) => ({ req, params }),
  })
);

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}/graphql`);
});
