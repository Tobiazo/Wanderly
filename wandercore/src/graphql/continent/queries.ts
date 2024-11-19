import { GraphQLList } from 'graphql';
import { ContinentType } from './type';
import { prisma } from '@/db';

export const getContinents = {
  type: new GraphQLList(ContinentType),
  resolve: async () => {
    return await prisma.continent.findMany({
      include: {
        countries: true,
      },
    });
  },
};
