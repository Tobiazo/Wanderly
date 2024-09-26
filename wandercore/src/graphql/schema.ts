import prisma from "@/db";
import {
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLString,
  GraphQLList,
  GraphQLFloat,
  GraphQLInt,
} from "graphql";

const CityType = new GraphQLObjectType({
  name: "City",
  fields: () => ({
    name: { type: GraphQLString },
    latitude: { type: GraphQLFloat },
    longtitude: { type: GraphQLFloat },
    inhabitants: { type: GraphQLInt },
  }),
});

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
