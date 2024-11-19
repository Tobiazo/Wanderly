import { GraphQLBoolean, GraphQLNonNull, GraphQLString } from "graphql";
import { Request, Response } from "express";
import { UserType } from "../user/type";
import { prisma } from "@/db";
import { verify, hash } from "@node-rs/argon2";
import { generateId } from "lucia";
import { lucia } from "@/auth";

export const userLogin = {
  type: UserType,
  args: {
    username: { type: new GraphQLNonNull(GraphQLString) },
    password: { type: new GraphQLNonNull(GraphQLString) },
  },
  resolve: async (
    _: unknown,
    args: { username: string; password: string },
    context: { res: Response },
  ) => {
    const { username, password } = args;
    const { res } = context;

    if (!username || !password) {
      throw new Error("Invalid credentials");
    }

    let user = await prisma.user.findUnique({
      where: { username },
      include: {
        wantToVisitCity: true,
        visitedCity: true,
      },
    });

    if (!user) {
      const passwordHash = await hash(password, {
        memoryCost: 19456,
        timeCost: 2,
        outputLen: 32,
        parallelism: 1,
      });
      const userId = generateId(15);

      try {
        await prisma.user.create({
          data: {
            id: userId,
            username: username,
            password_hash: passwordHash,
          },
        });

        user = await prisma.user.findUnique({
          where: { id: userId },
          include: {
            wantToVisitCity: true,
            visitedCity: true,
          },
        });
      } catch (error) {
        throw new Error(
          error instanceof Error ? error.message : "Something went wrong",
        );
      }
    } else {
      const validPassword = await verify(user.password_hash, password, {
        memoryCost: 19456,
        timeCost: 2,
        outputLen: 32,
        parallelism: 1,
      });

      if (!validPassword) {
        throw new Error("Invalid credentials");
      }
    }

    const session = await lucia.createSession(user!.id, {});
    const sessionCookie = lucia.createSessionCookie(session.id);
    res.cookie(
      sessionCookie.name,
      sessionCookie.value,
      sessionCookie.attributes,
    );

    return user;
  },
};

export const userSignUp = {
  type: UserType,
  args: {
    username: { type: new GraphQLNonNull(GraphQLString) },
    password: { type: new GraphQLNonNull(GraphQLString) },
  },
  resolve: async (
    _: unknown,
    args: { username: string; password: string },
    context: { res: Response },
  ) => {
    const { username, password } = args;
    const { res } = context;
    if (!username) {
      throw new Error("Invalid credentials");
    }
    if (!password) {
      throw new Error("Invalid credentials");
    }

    const passwordHash = await hash(password, {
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
        throw new Error("User already exists");
      }

      const user = await prisma.user.create({
        data: {
          id: userId,
          username: username,
          password_hash: passwordHash,
        },
      });

      const session = await lucia.createSession(userId, {});
      const sessionCookie = lucia.createSessionCookie(session.id);
      res.cookie(
        sessionCookie.name,
        sessionCookie.value,
        sessionCookie.attributes,
      );

      return user;
    } catch (error) {
      throw new Error(
        error instanceof Error ? error.message : "Something went wrong",
      );
    }
  },
};

export const userLogout = {
  type: GraphQLBoolean,
  resolve: async (
    _: unknown,
    __: unknown,
    context: { req: Request; res: Response },
  ) => {
    const { req, res } = context;

    if (!req.cookies.auth_session) {
      throw new Error("Not logged in");
    }

    await lucia.invalidateSession(req.cookies.auth_session);
    const sessionCookie = lucia.createBlankSessionCookie();
    res.cookie(
      sessionCookie.name,
      sessionCookie.value,
      sessionCookie.attributes,
    );

    return true;
  },
};
