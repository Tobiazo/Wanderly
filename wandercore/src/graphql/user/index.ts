import { GraphQLObjectType, GraphQLString } from 'graphql';
import { SessionType } from '../session';
import { prisma } from '@/db';

export const UserType: GraphQLObjectType = new GraphQLObjectType({
  name: 'User',
  fields: () => ({
    username: { type: GraphQLString },
    id: { type: GraphQLString },
    session: {
      type: SessionType,
      resolve: async (user) => {
        return prisma.session.findMany({
          where: { userId: user.id },
        });
      },
    },
  }),
});
