import {
  GraphQLFloat,
  GraphQLInt,
  GraphQLList,
  GraphQLNonNull,
  GraphQLString,
} from "graphql";
import { CityType } from "./type";
import { prisma } from "@/db";

interface GetCitiesArgs {
  name?: string;
  latitude?: number;
  longitude?: number;
  inhabitants?: number;
  description?: string;
  countryId?: string;
  countryName?: string;
  continentId?: string;
  orderBy?: string;
  searchTerm?: string;
  skip?: number;
  take?: number;
}

export const getCities = {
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
  resolve: async (_: unknown, args: GetCitiesArgs) => {
    const {
      name,
      latitude,
      longitude,
      inhabitants,
      description,
      continentId,
      countryName,
      countryId,
      searchTerm,
      skip,
      take,
      orderBy,
    } = args;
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

    if (orderBy === "asc" || orderBy === "desc") {
      queryOptions.orderBy = {
        name: orderBy,
      };
    }

    if (orderBy === "population-asc" || orderBy === "population-desc") {
      queryOptions.orderBy = {
        inhabitants: orderBy === "population-asc" ? "asc" : "desc",
      };
    }

    return await prisma.city.findMany(queryOptions);
  },
};

export const getCity = {
  type: CityType,
  args: {
    name: { type: new GraphQLNonNull(GraphQLString) },
  },
  resolve: async (_: unknown, args: { name: string }) => {
    const { name } = args;
    const city = await prisma.city.findUnique({
      where: { name },
      include: {
        country: true,
      },
    });

    if (!city) {
      throw new Error("City not found");
    }
    return city;
  },
};

export const getCityAmount = {
  type: GraphQLInt,
  args: {
    continentId: { type: GraphQLString },
    searchTerm: { type: GraphQLString },
  },
  resolve: async (
    _: unknown,
    args: { continentId: string; searchTerm: string },
  ) => {
    const { continentId, searchTerm } = args;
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
};
