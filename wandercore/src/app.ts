import express from 'express';
import { createHandler } from 'graphql-http/lib/use/express';
import { schema } from '@/graphql';
import cors from 'cors';
import { Session, User, verifyRequestOrigin } from 'lucia';
import { lucia } from './auth';
import { loginRouter } from './graphql/auth/login';
import { logoutRouter } from './graphql/auth/logout';
import { signupRouter } from './graphql/auth/signup';

const app = express();

app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true,
  })
);

app.use(
  '/graphql',
  createHandler({
    schema: schema,
  })
);

app.use(express.urlencoded());

app.use((req, res, next) => {
  if (req.method === 'GET') {
    return next();
  }

  const originHeader = req.headers.origin ?? null;
  const hostHeader = req.headers.host ?? null;

  // if (
  //   !originHeader ||
  //   !hostHeader ||
  //   !verifyRequestOrigin(originHeader, [hostHeader])
  // ) {
  //   return res.status(403).end();
  // }

  return next();
});

app.use(async (req, res, next) => {
  const sessionId = lucia.readSessionCookie(req.headers.cookie ?? '');
  if (!sessionId) {
    res.locals.user = null;
    res.locals.session = null;
    return next();
  }

  const { session, user } = await lucia.validateSession(sessionId);
  if (session && session.fresh) {
    res.appendHeader(
      'Set-Cookie',
      lucia.createSessionCookie(session.id).serialize()
    );
  }
  if (!session) {
    res.appendHeader(
      'Set-Cookie',
      lucia.createBlankSessionCookie().serialize()
    );
  }
  res.locals.session = session;
  res.locals.user = user;
  return next();
});

declare global {
  namespace Express {
    interface Locals {
      user: User | null;
      session: Session | null;
    }
  }
}

app.use(loginRouter, logoutRouter, signupRouter);

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}/graphql`);
});
