import {
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLList,
  GraphQLString,
  GraphQLInt,
  GraphQLFloat,
  GraphQLNonNull,
} from 'graphql';
import { CityType } from './city';
import { prisma } from '@/db';
import { UserType } from './user';
import { lucia } from '@/auth';
import { verify, hash } from '@node-rs/argon2';
import { Request } from 'express';
import { generateId } from 'lucia';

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
  },
});

export const Mutation = new GraphQLObjectType({
  name: 'Mutation',
  fields: {
    login: {
      type: UserType,
      args: {
        username: { type: new GraphQLNonNull(GraphQLString) },
        password: { type: new GraphQLNonNull(GraphQLString) },
      },
      resolve: async (_, { username, password }, { req }) => {
        const request = req as Request;
        if (!username || !password) {
          throw new Error('Invalid credentials');
        }

        const existingUser = await prisma.user.findUnique({
          where: { username },
        });

        if (!existingUser) {
          throw new Error('User do not exist');
        }

        const validPassword = await verify(
          existingUser.password_hash,
          password,
          {
            memoryCost: 19456,
            timeCost: 2,
            outputLen: 32,
            parallelism: 1,
          }
        );
        if (!validPassword) {
          throw new Error('Inavlid credentials');
        }
        const session = await lucia.createSession(existingUser.id, {});
        request.res?.cookie(
          'Set-Cookie',
          lucia.createSessionCookie(session.id).serialize()
        );

        return existingUser;
      },
    },
    signup: {
      type: UserType,
      args: {
        username: { type: new GraphQLNonNull(GraphQLString) },
        password: { type: new GraphQLNonNull(GraphQLString) },
      },
      resolve: async (_, { username, password }, { req }) => {
        const request = req as Request;
        console.log(username, password);
        if (!username) {
          throw new Error('Invalid credentials');
        }
        if (!password) {
          throw new Error('Invalid credentials');
        }

        const passwordHash = await hash(password, {
          // recommended minimum parameters
          memoryCost: 19456,
          timeCost: 2,
          outputLen: 32,
          parallelism: 1,
        });
        const userId = generateId(15);

        try {
          const existingUser = await prisma.user.findUnique({
            where: { username },
          });
          if (existingUser) {
            throw new Error('User already exist');
          }
          const user = await prisma.user.create({
            data: {
              id: userId,
              username: username,
              password_hash: passwordHash,
            },
          });

          const session = await lucia.createSession(userId, {});
          request.res?.cookie(
            'Set-Cookie',
            lucia.createSessionCookie(session.id).serialize()
          );
          return user;
        } catch (e) {
          if (e instanceof Error) {
            throw new Error(e.message);
          } else {
            throw new Error('Something went wrong');
          }
        }
      },
    },
    logout: {
      type: UserType,
      resolve: async (_, __, { req }) => {
        const request = req as Request;
        if (!request.res?.locals.session) {
          throw new Error('Not logged in');
        }
        await lucia.invalidateSession(request.res.locals.session.id);
        return request.res
          .setHeader('Set-Cookie', lucia.createBlankSessionCookie().serialize())
          .redirect('/login');
      },
    },
  },
});

export const schema = new GraphQLSchema({
  query: RootQuery,
  mutation: Mutation,
});
