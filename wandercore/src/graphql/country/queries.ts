import { GraphQLList } from 'graphql';
import { CountryType } from './type';
import { prisma } from '@/db';

export const getCountries = {
  type: new GraphQLList(CountryType),
  resolve: async () => {
    return await prisma.country.findMany({});
  },
};
