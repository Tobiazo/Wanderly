import { GraphQLNonNull, GraphQLString } from "graphql";
import { UserType } from "../user/type";
import { Request } from "express";
import { prisma } from "@/db";

export const updateVisitedCities = {
  type: UserType,
  args: {
    visitedCityName: { type: new GraphQLNonNull(GraphQLString) },
  },
  resolve: async (
    _: unknown,
    args: { visitedCityName: string },
    context: { req: Request },
  ) => {
    const { visitedCityName } = args;
    const { req } = context;

    if (!req.cookies.auth_session) {
      throw new Error("Cannot change preference when you are not logged in");
    }

    let user = await prisma.user.findFirst({
      where: {
        sessions: {
          some: {
            id: req.cookies.auth_session,
          },
        },
      },
      include: {
        wantToVisitCity: true,
        visitedCity: true,
      },
    });

    if (!user) {
      throw new Error("User not found or not authenticated");
    }

    const userWithCity = await prisma.user.findUnique({
      where: { id: user.id },
      select: {
        visitedCity: {
          where: { name: visitedCityName },
          select: { name: true },
        },
      },
    });

    if (!userWithCity) {
      throw new Error("User not found or the city does not exist");
    }

    user = await prisma.user.update({
      where: { id: user.id },
      include: {
        wantToVisitCity: true,
        visitedCity: true,
      },
      data: {
        visitedCity: userWithCity.visitedCity.length
          ? { disconnect: { name: visitedCityName } }
          : { connect: { name: visitedCityName } },
      },
    });

    return user;
  },
};

export const updateWantToVisit = {
  type: UserType,
  args: {
    wantToVisitCityName: { type: new GraphQLNonNull(GraphQLString) },
  },
  resolve: async (
    _: unknown,
    args: { wantToVisitCityName: string },
    context: { req: Request },
  ) => {
    const { wantToVisitCityName } = args;
    const { req } = context;

    if (!req.cookies.auth_session) {
      throw new Error("Cannot change preference when you are not logged in");
    }

    let user = await prisma.user.findFirst({
      where: {
        sessions: {
          some: {
            id: req.cookies.auth_session,
          },
        },
      },
      include: {
        wantToVisitCity: true,
        visitedCity: true,
      },
    });

    if (!user) {
      throw new Error("User not found or not authenticated");
    }

    const userWithCity = await prisma.user.findUnique({
      where: { id: user.id },
      select: {
        wantToVisitCity: {
          where: { name: wantToVisitCityName },
          select: { name: true },
        },
      },
    });

    if (!userWithCity) {
      throw new Error("User not found or the city does not exist");
    }

    user = await prisma.user.update({
      where: { id: user.id },
      include: {
        wantToVisitCity: true,
        visitedCity: true,
      },
      data: {
        wantToVisitCity: userWithCity.wantToVisitCity.length
          ? { disconnect: { name: wantToVisitCityName } }
          : { connect: { name: wantToVisitCityName } },
      },
    });

    return user;
  },
};
