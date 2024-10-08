import express from 'express';
import { hash } from '@node-rs/argon2';
import { generateId } from 'lucia';
import { prisma } from '@/db';
import { lucia } from '.';

export const signupRouter = express.Router();

signupRouter.post('/signup', async (req, res) => {
  const username: string | null = req.body.username ?? null;
  if (
    !username ||
    username.length < 3 ||
    username.length > 31 ||
    !/^[a-z0-9_-]+$/.test(username)
  ) {
    const json = '{error: "invalid username"}';
    return res
      .setHeader('Content-Type', 'application/json')
      .status(500)
      .send(JSON.parse(json));
  }
  const password: string | null = req.body.password ?? null;
  if (!password || password.length < 6 || password.length > 255) {
    const json = '{error: "invalid password"}';
    return res
      .setHeader('Content-Type', 'application/json')
      .status(500)
      .send(JSON.parse(json));
  }

  const passwordHash = await hash(password, {
    // recommended minimum parameters
    memoryCost: 19456,
    timeCost: 2,
    outputLen: 32,
    parallelism: 1,
  });
  const userId = generateId(15);

  try {
    const existingUser = await prisma.user.findUnique({
      where: { username },
    });
    if (existingUser) {
      const json = '{error: "User already exists"}';
      return res
        .setHeader('Content-Type', 'application/json')
        .status(500)
        .send(JSON.parse(json));
    }
    await prisma.user.create({
      data: {
        id: userId,
        username,
        password_hash: passwordHash,
      },
    });

    const session = await lucia.createSession(userId, {});
    return res
      .appendHeader(
        'Set-Cookie',
        lucia.createSessionCookie(session.id).serialize()
      )
      .redirect('/');
  } catch (e) {
    let json = '';
    if (e instanceof Error) {
      json = `{error: "${e.message}" }`;
    } else {
      json = '{error: "Something went wrong"}';
    }
    return res
      .setHeader('Content-Type', 'application/json')
      .status(500)
      .send(JSON.parse(json));
  }
});
