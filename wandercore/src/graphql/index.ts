import prisma from "@/db";
import { GraphQLObjectType, GraphQLSchema, GraphQLList, GraphQLString, GraphQLInt, GraphQLFloat } from "graphql";
import CityType from "./city";

const RootQuery = new GraphQLObjectType({
  name: "RootQueryType",
  fields: {
    cities: {
      type: new GraphQLList(CityType),
      args: {
        name: { type: GraphQLString },
        latitude: { type: GraphQLFloat },
        longitude: { type: GraphQLFloat },
        inhabitants: { type: GraphQLInt },
        minInhabitants: { type: GraphQLInt },
        maxInhabitants: { type: GraphQLInt },
      },
      resolve: async (_, { name, latitude, longitude, inhabitants, minInhabitants, maxInhabitants }) => {
        const filter = {
          ...(name && { name }),
          ...(latitude && { latitude }),
          ...(longitude && { longitude }),
          ...(inhabitants && { inhabitants }),
          ...(minInhabitants || maxInhabitants ? {
            inhabitants: {
              ...(minInhabitants && { gte: minInhabitants }),
              ...(maxInhabitants && { lte: maxInhabitants })
            }
          } : {})
        };

        return await prisma.city.findMany({
          where: filter,
        });
      },
    },
  },
});

export default new GraphQLSchema({
  query: RootQuery,
});
