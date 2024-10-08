import { GraphQLObjectType, GraphQLString, GraphQLList } from 'graphql';
import { CountryType } from '../country';
import { prisma } from '@/db';

export const ContinentType: GraphQLObjectType = new GraphQLObjectType({
  name: 'Continent',
  fields: () => ({
    name: { type: GraphQLString },
    countries: {
      type: new GraphQLList(CountryType),
      resolve: async (continent) => {
        return await prisma.country.findMany({
          where: { continentId: continent.name },
        });
      },
    },
  }),
});
