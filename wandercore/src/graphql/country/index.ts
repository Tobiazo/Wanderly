import { GraphQLObjectType, GraphQLString, GraphQLList } from 'graphql';
import { CityType } from '../city';
import { ContinentType } from '../continent';
import { prisma } from '@/db';

export const CountryType: GraphQLObjectType = new GraphQLObjectType({
  name: 'Country',
  fields: () => ({
    name: { type: GraphQLString },
    continentId: { type: GraphQLString },
    continent: {
      type: ContinentType,
      resolve: async (country) => {
        return await prisma.continent.findUnique({
          where: { name: country.continentId },
        });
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
