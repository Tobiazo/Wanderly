import {
  GraphQLObjectType,
  GraphQLString,
  GraphQLFloat,
  GraphQLInt,
  GraphQLList,
} from 'graphql';
import { CountryType } from '../country/type';
import { prisma } from '@/db';
import { CommentType } from '../comment/type';

export const CityType: GraphQLObjectType = new GraphQLObjectType({
  name: 'City',
  fields: () => ({
    name: { type: GraphQLString },
    latitude: { type: GraphQLFloat },
    longitude: { type: GraphQLFloat },
    inhabitants: { type: GraphQLInt },
    description: { type: GraphQLString },
    image: { type: GraphQLString },
    comments: { type: new GraphQLList(CommentType) },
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
  }),
});
