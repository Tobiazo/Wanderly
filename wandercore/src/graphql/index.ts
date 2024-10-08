import {
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLList,
  GraphQLString,
  GraphQLInt,
  GraphQLFloat,
} from 'graphql';
import { CityType } from './city';
import { prisma } from '@/db';
import { UserType } from './user';
import { SessionType } from './session';

export const RootQuery = new GraphQLObjectType({
  name: 'RootQueryType',
  fields: {
    continents: {
      type: new GraphQLList(ContinentType),
      resolve: async (_, { name, countries }) => {
        return await prisma.continent.findMany({
          include: {
            countries: true,
          },
        });
      },
    },
    countries: {
      type: new GraphQLList(CountryType),
      resolve: async (_, { name, continentId, continent }) => {
        return await prisma.country.findMany({});
      },
    },
    cities: {
      type: new GraphQLList(CityType),
      args: {
        name: { type: GraphQLString },
        latitude: { type: GraphQLFloat },
        longitude: { type: GraphQLFloat },
        inhabitants: { type: GraphQLInt },
        minInhabitants: { type: GraphQLInt },
        maxInhabitants: { type: GraphQLInt },
        description: { type: GraphQLString },
        countryId: { type: GraphQLString },
        continentId: { type: GraphQLString },
      },
      resolve: async (
        _,
        {
          name,
          latitude,
          longitude,
          inhabitants,
          minInhabitants,
          maxInhabitants,
          description,
          countryId,
          continentId,
        }
      ) => {
        const filter = {
          ...(name && { name: { contains: name } }),
          ...(latitude && { latitude }),
          ...(longitude && { longitude }),
          ...(inhabitants && { inhabitants }),
          ...(minInhabitants || maxInhabitants
            ? {
                inhabitants: {
                  ...(minInhabitants && { gte: minInhabitants }),
                  ...(maxInhabitants && { lte: maxInhabitants }),
                },
              }
            : {}),
          ...(description && { description: { contains: description } }),
          ...(countryId && { countryId }),
          ...(continentId
            ? {
                country: {
                  continentId: continentId,
                },
              }
            : {}),
        };

        return await prisma.city.findMany({
          where: filter,
          include: {
            country: true,
          },
        });
      },
    },
    user: {
      type: UserType,
      args: {
        username: { type: GraphQLString },
        id: { type: GraphQLString },
      },
      resolve: async (_, { username, id }) => {
        const filter = {
          ...(username && { username }),
          ...(id && { id }),
        };

        return prisma.user.findUnique({
          where: filter,
        });
      },
    },
    sessions: {
      type: SessionType,
      args: {
        userId: { type: GraphQLString },
      },
      resolve: async (_, { userId }) => {
        const filter = {
          ...(userId && { userId }),
        };
        return prisma.session.findMany({
          where: filter,
          include: {
            user: true,
          },
        });
      },
    },
  },
});

export const schema = new GraphQLSchema({
  query: RootQuery,
});
