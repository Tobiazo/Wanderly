import {
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLList,
  GraphQLString,
  GraphQLInt,
  GraphQLFloat,
} from "graphql";
import { CityType } from "./city";
import prisma from "@/db";
import { ContinentType } from "./continent";
import { CountryType } from "./country";

export const RootQuery = new GraphQLObjectType({
  name: "RootQueryType",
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
        minInhabitants: { type: GraphQLInt },
        maxInhabitants: { type: GraphQLInt },
        description: { type: GraphQLString },
        countryId: { type: GraphQLString },
        continentId: { type: GraphQLString },
        orderBy: { type: GraphQLString },
        searchTerm: { type: GraphQLString },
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
          orderBy,
          searchTerm,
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
          ...(searchTerm && {
            OR: [
              { name: { contains: searchTerm } },
              { description: { contains: searchTerm} },
            ],
          }),
        };

        const queryOptions: any = {
          where: filter,
          include: {
            country: true,
          },
        };

        if (orderBy === 'asc' || orderBy === 'desc') {
          queryOptions.orderBy = {
            name: orderBy,  // Use the provided sortOrder
          };
        }

        return await prisma.city.findMany(queryOptions);
      },
    },
  },
});

export const schema = new GraphQLSchema({
  query: RootQuery,
});
