import { Request, Response } from "express";
import { UserType } from "./type";
import { prisma } from "@/db";

export const getUser = {
  type: UserType,
  resolve: async (_: unknown, __: unknown, context: { req: Request }) => {
    const { req } = context;
    const sessionId = req.cookies.auth_session;
    if (!sessionId) {
      throw new Error("No session available, please log in.");
    }

    try {
      const user = await prisma.user.findFirst({
        where: {
          sessions: {
            some: {
              id: sessionId,
            },
          },
        },
        include: {
          wantToVisitCity: true,
          visitedCity: true,
        },
      });

      if (!user) {
        throw new Error("User not found or session is invalid.");
      }

      return user;
    } catch (error) {
      throw new Error(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    }
  },
};
