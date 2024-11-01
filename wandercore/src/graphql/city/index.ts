import {
  GraphQLObjectType,
  GraphQLString,
  GraphQLFloat,
  GraphQLInt,
} from "graphql";
import { CountryType } from "../country";
import { ContinentType } from "../continent";
import { prisma } from "@/db";

export const CityType: GraphQLObjectType = new GraphQLObjectType({
  name: "City",
  fields: () => ({
    name: { type: GraphQLString },
    latitude: { type: GraphQLFloat },
    longitude: { type: GraphQLFloat },
    inhabitants: { type: GraphQLInt },
    description: { type: GraphQLString },
    image: { type: GraphQLString },
    countryId: { type: GraphQLString },
    country: {
      type: CountryType,
      resolve: async (city) => {
        return await prisma.country.findUnique({
          where: { name: city.countryId },
          select: { name: true, isocode: true },
        });
      },
    },
    continent: {
      type: ContinentType,
      resolve: async (city) => {
        const country = await prisma.country.findUnique({
          where: { name: city.countryId },
          select: { continentId: true },
        });

        if (country?.continentId) {
          return await prisma.continent.findUnique({
            where: { name: country.continentId },
          });
        }

        return null;
      },
    },
  }),
});
