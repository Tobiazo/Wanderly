import prisma from "@/db";
import { GraphQLObjectType, GraphQLSchema, GraphQLList } from "graphql";
import CityType from "./city";

const RootQuery = new GraphQLObjectType({
  name: "RootQueryType",
  fields: {
    cities: {
      type: new GraphQLList(CityType),
      resolve: async () => {
        return await prisma.city.findMany();
      },
    },
  },
});

export default new GraphQLSchema({
  query: RootQuery,
});
