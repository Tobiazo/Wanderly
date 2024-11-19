import { GraphQLList, GraphQLNonNull, GraphQLString } from 'graphql';
import { CommentType } from './type';
import { prisma } from '@/db';

export const getCommentsByCityId = {
  type: new GraphQLList(CommentType),
  args: {
    cityId: { type: new GraphQLNonNull(GraphQLString) },
  },
  resolve: async (_: unknown, args: { cityId: string }) => {
    const { cityId } = args;
    const comments = await prisma.comment.findMany({
      where: {
        cityId: cityId,
      },
      include: {
        user: {
          select: {
            id: true,
            username: true,
          },
        },
      },
    });

    return comments;
  },
};
