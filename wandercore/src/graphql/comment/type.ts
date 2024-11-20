import { GraphQLInt, GraphQLObjectType, GraphQLString } from "graphql";
import { prisma } from "@/db";
import { UserType } from "../user/type";
import { CityType } from "../city/type";

export const CommentType: GraphQLObjectType = new GraphQLObjectType({
  name: "Comment",
  fields: () => ({
    id: { type: GraphQLInt },
    description: { type: GraphQLString },
    rating: { type: GraphQLInt },
    userId: { type: GraphQLString },
    cityId: { type: GraphQLString },
    city: {
      type: CityType,
      resolve: async (comment) => {
        return await prisma.city.findUnique({
          where: { name: comment.cityId },
        });
      },
    },
    user: {
      type: UserType,
      resolve: async (comment) => {
        return await prisma.user.findUnique({
          where: { id: comment.userId },
          select: {
            id: true,
            username: true,
          },
        });
      },
    },
  }),
});
