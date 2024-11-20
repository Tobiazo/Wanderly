import { GraphQLObjectType, GraphQLString } from "graphql";
import { prisma } from "@/db";
import { UserType } from "../user/type";

export const SessionType: GraphQLObjectType = new GraphQLObjectType({
  name: "Session",
  fields: () => ({
    id: { type: GraphQLString },
    userId: { type: GraphQLString },
    expiresAt: { type: GraphQLString },
    user: {
      type: UserType,
      resolve: async (session) => {
        return await prisma.user.findUnique({
          where: { id: session.userId },
        });
      },
    },
  }),
});
