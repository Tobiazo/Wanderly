import {
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLList,
  GraphQLString,
  GraphQLInt,
  GraphQLFloat,
  GraphQLNonNull,
  GraphQLBoolean,
} from 'graphql';
import { CityType } from './city';
import { prisma } from '@/db';
import { UserType } from './user';
import { lucia } from '@/auth';
import { verify, hash } from '@node-rs/argon2';
import { Request, Response } from 'express';
import { generateId } from 'lucia';
import { ContinentType } from './continent';
import { CountryType } from './country';
import { CommentType } from './comment';

export const RootQuery = new GraphQLObjectType({
  name: 'RootQueryType',
  fields: {
    continents: {
      type: new GraphQLList(ContinentType),
      resolve: async () => {
        return await prisma.continent.findMany({
          include: {
            countries: true,
          },
        });
      },
    },
    countries: {
      type: new GraphQLList(CountryType),
      resolve: async () => {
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
        description: { type: GraphQLString },
        countryId: { type: GraphQLString },
        countryName: { type: GraphQLString },
        continentId: { type: GraphQLString },
        orderBy: { type: GraphQLString },
        searchTerm: { type: GraphQLString },
        skip: { type: GraphQLInt },
        take: { type: GraphQLInt },
      },
      resolve: async (
        _,
        {
          name,
          latitude,
          longitude,
          inhabitants,
          description,
          countryId,
          countryName,
          continentId,
          orderBy,
          searchTerm,
          skip,
          take,
        }
      ) => {
        const filter = {
          ...(name && { name: { contains: name } }),
    ...(latitude && { latitude }),
    ...(longitude && { longitude }),
    ...(inhabitants && { inhabitants }),
    ...(description && { description: { contains: description } }),
    ...(countryName && { country: { name: { contains: countryName } } }),
    ...(countryId && { countryId }),
    ...(continentId
      ? {
          country: {
            continentId: continentId ?? undefined,
          },
        }
      : {}),
    ...(searchTerm && {
            OR: [
              { name: { contains: searchTerm } },
              { country: { name: { contains: searchTerm } } },
              { description: { contains: searchTerm } },
            ],
          }),
        };

        const queryOptions: any = {
          where: filter,
          include: {
            country: true,
          },
          skip: skip || 0,
          take: take || 12,
        };

        if (orderBy === 'asc' || orderBy === 'desc') {
          queryOptions.orderBy = {
            name: orderBy,
          };
        }

        if (orderBy === 'population-asc' || orderBy === 'population-desc') {
          queryOptions.orderBy = {
            inhabitants: orderBy === 'population-asc' ? 'asc' : 'desc',
          };
        }

        return await prisma.city.findMany(queryOptions);
      },
    },
    city: {
      type: CityType,
      args: {
        name: { type: new GraphQLNonNull(GraphQLString) },
      },
      resolve: async (_, { name }) => {
        const city = await prisma.city.findUnique({
          where: { name },
          include: {
            country: true,
          },
        });

        if (!city) {
          throw new Error('City not found');
        }
        return city;
      },
    },
    cityAmount: {
      type: GraphQLInt,
      args: {
        continentId: { type: GraphQLString },
        searchTerm: { type: GraphQLString },
      },
      resolve: async (_, { continentId, searchTerm }) => {
        const filter = {
          ...(continentId
            ? {
                country: {
                  continentId: continentId ?? undefined,
                },
              }
            : {}),
          ...(searchTerm && {
            OR: [
              { name: { contains: searchTerm } },
              { description: { contains: searchTerm } },
            ],
          }),
        };

        return await prisma.city.count({
          where: filter,
        });
      },
    },
    comments: {
      type: new GraphQLList(CommentType),
      args: {
        cityId: { type: new GraphQLNonNull(GraphQLString) },
      },
      resolve: async (_, { cityId }, context) => {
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
    },
    user: {
      type: UserType,
      resolve: async (_, __, context) => {
        const { req, res } = context as { req: Request; res: Response };
        const sessionId = req.cookies.auth_session;
        if (!sessionId) {
          throw new Error('No session available, please log in.');
        }

        try {
          const user = await prisma.user.findFirst({
            where: {
              sessions: {
                some: {
                  id: sessionId,
                },
              },
            },
            include: {
              wantToVisitCity: true,
              visitedCity: true,
            },
          });

          if (!user) {
            throw new Error('User not found or session is invalid.');
          }

          return user;
        } catch (error) {
          throw new Error(
            error instanceof Error ? error.message : 'Something went wrong.'
          );
        }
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
      resolve: async (_, { username, password }, context) => {
        const { res } = context as { res: Response };

        if (!username || !password) {
          throw new Error('Invalid credentials');
        }

        let user = await prisma.user.findUnique({
          where: { username },
          include: {
            wantToVisitCity: true,
            visitedCity: true,
          },
        });

        if (!user) {
          const passwordHash = await hash(password, {
            memoryCost: 19456,
            timeCost: 2,
            outputLen: 32,
            parallelism: 1,
          });
          const userId = generateId(15);

          try {
            await prisma.user.create({
              data: {
                id: userId,
                username: username,
                password_hash: passwordHash,
              },
            });

            user = await prisma.user.findUnique({
              where: { id: userId },
              include: {
                wantToVisitCity: true,
                visitedCity: true,
              },
            });
          } catch (error) {
            throw new Error(
              error instanceof Error ? error.message : 'Something went wrong'
            );
          }
        } else {
          const validPassword = await verify(user.password_hash, password, {
            memoryCost: 19456,
            timeCost: 2,
            outputLen: 32,
            parallelism: 1,
          });

          if (!validPassword) {
            throw new Error('Invalid credentials');
          }
        }

        const session = await lucia.createSession(user!.id, {});
        const sessionCookie = lucia.createSessionCookie(session.id);
        res.cookie(
          sessionCookie.name,
          sessionCookie.value,
          sessionCookie.attributes
        );

        return user;
      },
    },
    signup: {
      type: UserType,
      args: {
        username: { type: new GraphQLNonNull(GraphQLString) },
        password: { type: new GraphQLNonNull(GraphQLString) },
      },
      resolve: async (_, { username, password }, { res }) => {
        const response = res as Response;
        if (!username) {
          throw new Error('Invalid credentials');
        }
        if (!password) {
          throw new Error('Invalid credentials');
        }

        const passwordHash = await hash(password, {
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
            throw new Error('User already exists');
          }

          const user = await prisma.user.create({
            data: {
              id: userId,
              username: username,
              password_hash: passwordHash,
            },
          });

          const session = await lucia.createSession(userId, {});
          const sessionCookie = lucia.createSessionCookie(session.id);
          res.cookie(
            sessionCookie.name,
            sessionCookie.value,
            sessionCookie.attributes
          );

          return user;
        } catch (error) {
          throw new Error(
            error instanceof Error ? error.message : 'Something went wrong'
          );
        }
      },
    },

    logout: {
      type: GraphQLBoolean,
      resolve: async (_, __, context) => {
        const { req, res } = context as { req: Request; res: Response };

        if (!req.cookies.auth_session) {
          throw new Error('Not logged in');
        }

        await lucia.invalidateSession(req.cookies.auth_session);
        const sessionCookie = lucia.createBlankSessionCookie();
        res.cookie(
          sessionCookie.name,
          sessionCookie.value,
          sessionCookie.attributes
        );

        return true;
      },
    },

    updateVisitedCity: {
      type: UserType,
      args: {
        visitedCityName: { type: new GraphQLNonNull(GraphQLString) },
      },
      resolve: async (_, { visitedCityName }, context) => {
        const { req, res } = context as { req: Request; res: Response };

        if (!req.cookies.auth_session) {
          throw new Error(
            'Cannot change preference when you are not logged in'
          );
        }

        let user = await prisma.user.findFirst({
          where: {
            sessions: {
              some: {
                id: req.cookies.auth_session,
              },
            },
          },
          include: {
            wantToVisitCity: true,
            visitedCity: true,
          },
        });

        if (!user) {
          throw new Error('User not found or not authenticated');
        }

        const userWithCity = await prisma.user.findUnique({
          where: { id: user.id },
          select: {
            visitedCity: {
              where: { name: visitedCityName },
              select: { name: true },
            },
          },
        });

        if (!userWithCity) {
          throw new Error('User not found or the city does not exist');
        }

        user = await prisma.user.update({
          where: { id: user.id },
          include: {
            wantToVisitCity: true,
            visitedCity: true,
          },
          data: {
            visitedCity: userWithCity.visitedCity.length
              ? { disconnect: { name: visitedCityName } }
              : { connect: { name: visitedCityName } },
          },
        });

        return user;
      },
    },

    updateWantToVisitCity: {
      type: UserType,
      args: {
        wantToVisitCityName: { type: new GraphQLNonNull(GraphQLString) },
      },
      resolve: async (_, { wantToVisitCityName }, context) => {
        const { req, res } = context as { req: Request; res: Response };

        if (!req.cookies.auth_session) {
          throw new Error(
            'Cannot change preference when you are not logged in'
          );
        }

        let user = await prisma.user.findFirst({
          where: {
            sessions: {
              some: {
                id: req.cookies.auth_session,
              },
            },
          },
          include: {
            wantToVisitCity: true,
            visitedCity: true,
          },
        });

        if (!user) {
          throw new Error('User not found or not authenticated');
        }

        const userWithCity = await prisma.user.findUnique({
          where: { id: user.id },
          select: {
            wantToVisitCity: {
              where: { name: wantToVisitCityName },
              select: { name: true },
            },
          },
        });

        if (!userWithCity) {
          throw new Error('User not found or the city does not exist');
        }

        user = await prisma.user.update({
          where: { id: user.id },
          include: {
            wantToVisitCity: true,
            visitedCity: true,
          },
          data: {
            wantToVisitCity: userWithCity.wantToVisitCity.length
              ? { disconnect: { name: wantToVisitCityName } }
              : { connect: { name: wantToVisitCityName } },
          },
        });

        return user;
      },
    },

    createComment: {
      type: CommentType,
      args: {
        description: { type: new GraphQLNonNull(GraphQLString) },
        rating: { type: new GraphQLNonNull(GraphQLInt) },
        cityName: { type: new GraphQLNonNull(GraphQLString) },
      },
      resolve: async (_, { description, rating, cityName }, context) => {
        const { req, res } = context as { req: Request; res: Response };

        if (!req.cookies.auth_session) {
          throw new Error('Cannot post a comment when you are not logged in');
        }

        const user = await prisma.user.findFirst({
          where: {
            sessions: {
              some: {
                id: req.cookies.auth_session,
              },
            },
          },
        });

        if (!user) {
          throw new Error('User not found or not authenticated');
        }

        const city = await prisma.city.findUnique({
          where: {
            name: cityName,
          },
        });

        if (!city) {
          throw new Error('City not found');
        }

        const comment = await prisma.comment.create({
          data: {
            description,
            rating,
            userId: user.id,
            cityId: city.name,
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

        return comment;
      },
    },

    deleteComment: {
      type: GraphQLBoolean,
      args: {
        commentId: { type: new GraphQLNonNull(GraphQLInt) },
      },
      resolve: async (_, { commentId }, context) => {
        const { req, res } = context as { req: Request; res: Response };

        if (!req.cookies.auth_session) {
          throw new Error('Cannot delete a comment when you are not logged in');
        }

        const user = await prisma.user.findFirst({
          where: {
            sessions: {
              some: {
                id: req.cookies.auth_session,
              },
            },
          },
        });

        if (!user) {
          throw new Error('User not found or not authenticated');
        }

        const comment = await prisma.comment.findUnique({
          where: {
            id: commentId,
          },
        });

        if (!comment) {
          throw new Error('Comment not found');
        }

        if (comment.userId !== user.id) {
          throw new Error('You are not authorized to delete this comment');
        }

        await prisma.comment.delete({
          where: {
            id: commentId,
          },
        });

        return true;
      },
    },
    updateComment: {
      type: CommentType,
      args: {
        cityName: { type: new GraphQLNonNull(GraphQLString) }, // Identify the comment by cityId
        description: { type: GraphQLString },
        rating: { type: GraphQLInt },
      },
      resolve: async (_, { cityName, description, rating }, context) => {
        const { req, res } = context as { req: Request; res: Response };

        if (!req.cookies.auth_session) {
          throw new Error('Cannot edit a comment when you are not logged in');
        }

        const user = await prisma.user.findFirst({
          where: {
            sessions: {
              some: {
                id: req.cookies.auth_session,
              },
            },
          },
        });

        if (!user) {
          throw new Error('User not found or not authenticated');
        }

        const comment = await prisma.comment.findFirst({
          where: {
            userId: user.id,
            cityId: cityName,
          },
        });

        if (!comment) {
          throw new Error(
            'Comment not found or you are not authorized to edit this comment'
          );
        }

        const updatedComment = await prisma.comment.update({
          where: {
            id: comment.id,
          },
          data: {
            ...(description && { description }),
            ...(rating !== undefined && { rating }),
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

        return updatedComment;
      },
    },
  },
});

export const schema = new GraphQLSchema({
  query: RootQuery,
  mutation: Mutation,
});
