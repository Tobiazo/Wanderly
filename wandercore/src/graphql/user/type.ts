import { GraphQLList, GraphQLObjectType, GraphQLString } from "graphql";
import { SessionType } from "../session/type";
import { prisma } from "@/db";
import { CityType } from "../city/type";

export const UserType: GraphQLObjectType = new GraphQLObjectType({
  name: "User",
  fields: () => ({
    username: { type: GraphQLString },
    id: { type: GraphQLString },
    visitedCity: {
      type: new GraphQLList(CityType),
      resolve: (user) => {
        if (!user || !user.id) {
          throw new Error("User ID is required to fetch visited cities.");
        }
        return prisma.city.findMany({
          where: { usersVisitedCity: { some: { id: user.id } } },
        });
      },
    },
    wantToVisitCity: {
      type: new GraphQLList(CityType),
      resolve: (user) => {
        if (!user || !user.id) {
          throw new Error(
            "User ID is required to fetch cities the user wants to visit.",
          );
        }
        return prisma.city.findMany({
          where: { usersWantToVisit: { some: { id: user.id } } },
        });
      },
    },
    session: {
      type: new GraphQLList(SessionType),
      resolve: (user) => {
        if (!user || !user.id) {
          throw new Error("User ID is required to fetch sessions.");
        }
        return prisma.session.findMany({
          where: { userId: user.id },
        });
      },
    },
  }),
});
