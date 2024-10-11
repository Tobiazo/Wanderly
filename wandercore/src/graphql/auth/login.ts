import express from 'express';
import { prisma } from '@/db';
import { verify } from '@node-rs/argon2';
import { lucia } from '../../auth';

export const loginRouter = express.Router();

loginRouter.post('/login', async (req, res) => {
  console.log('we are here at least');
  const json = '{error: "invalid username or password"}';
  const username: string | null = req.body.username ?? null;
  if (
    !username ||
    username.length < 3 ||
    username.length > 31 ||
    !/^[a-z0-9_-]+$/.test(username)
  ) {
    return res
      .setHeader('Content-Type', 'application/json')
      .status(400)
      .send(JSON.parse(json));
  }
  const password: string | null = req.body.password ?? null;
  if (!password || password.length < 6 || password.length > 255) {
    return res
      .setHeader('Content-Type', 'application/json')
      .status(400)
      .send(JSON.parse(json));
  }

  const existingUser = await prisma.user.findUnique({
    where: { username },
  });

  if (!existingUser) {
    return res
      .setHeader('Content-Type', 'application/json')
      .status(400)
      .send(JSON.parse(json));
  }

  const validPassword = await verify(existingUser.password_hash, password, {
    memoryCost: 19456,
    timeCost: 2,
    outputLen: 32,
    parallelism: 1,
  });
  if (!validPassword) {
    // NOTE:
    // Returning immediately allows malicious actors to figure out valid usernames from response times,
    // allowing them to only focus on guessing passwords in brute-force attacks.
    // As a preventive measure, you may want to hash passwords even for invalid usernames.
    // However, valid usernames can be already be revealed with the signup page among other methods.
    // It will also be much more resource intensive.
    // Since protecting against this is non-trivial,
    // it is crucial your implementation is protected against brute-force attacks with login throttling, 2FA, etc.
    // If usernames are public, you can outright tell the user that the username is invalid.

    return res
      .setHeader('Content-Type', 'application/json')
      .status(400)
      .send(JSON.parse(json));
  }

  const session = await lucia.createSession(existingUser.id, {});
  res
    .appendHeader(
      'Set-Cookie',
      lucia.createSessionCookie(session.id).serialize()
    )
    .appendHeader('Location', '/')
    .redirect('/');
});
