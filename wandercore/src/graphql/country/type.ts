import { GraphQLObjectType, GraphQLString, GraphQLList } from "graphql";
import { CityType } from "../city/type";
import { prisma } from "@/db";

export const CountryType: GraphQLObjectType = new GraphQLObjectType({
  name: "Country",
  fields: () => ({
    name: { type: GraphQLString },
    isocode: { type: GraphQLString },
    continentId: {
      type: GraphQLString,
      resolve: async (country) => {
        const countryRecord = await prisma.country.findUnique({
          where: { name: country.name },
          select: { continentId: true },
        });
        return countryRecord?.continentId || null;
      },
    },
    cities: {
      type: new GraphQLList(CityType),
      resolve: async (country) => {
        return await prisma.city.findMany({
          where: { countryId: country.name },
        });
      },
    },
  }),
});
