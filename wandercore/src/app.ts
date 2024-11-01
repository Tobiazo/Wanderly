import express from 'express';
import { createHandler } from 'graphql-http/lib/use/express';
import { schema } from '@/graphql';
import cors from 'cors';
import cookieParser from 'cookie-parser';

const app = express();

app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true,
  })
);

app.use(cookieParser());

app.use('/graphql', (req, res, next) => {
  createHandler({
    schema,
    context: () => ({ req, res }),
  })(req, res, next);
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}/graphql`);
});
