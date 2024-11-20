import {
  GraphQLFloat,
  GraphQLInt,
  GraphQLList,
  GraphQLNonNull,
  GraphQLObjectType,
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

const FiltersType = new GraphQLObjectType({
  name: "Filters",
  fields: {
    continents: {
      type: new GraphQLList(
        new GraphQLObjectType({
          name: "ContinentInfo",
          fields: {
            continentId: { type: GraphQLString },
            count: { type: GraphQLInt },
          },
        })
      ),
    },
  },
});

const CitiesResponseType = new GraphQLObjectType({
  name: "CitiesResponse",
  fields: {
    amount: { type: GraphQLInt },
    filters: { type: FiltersType },
    cities: { type: new GraphQLList(CityType) },
  },
});

export const getCities = {
  type: CitiesResponseType,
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
        country: {
          select: {
            name: true,
            isocode: true,
            continentId: true,
          },
        },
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

    const cities = await prisma.city.findMany(queryOptions);

    const amount = await prisma.city.count({
      where: filter,
    });

    const filterForFilters = {
      ...(searchTerm && {
        OR: [
          { name: { contains: searchTerm } },
          { country: { name: { contains: searchTerm } } },
          { description: { contains: searchTerm } },
        ],
      }),
    };

    const allCitiesForFilters = await prisma.city.findMany({
      where: filterForFilters,
      include: {
        country: {
          select: {
            continentId: true,
          },
        },
      },
    });

    const continentCounts: Record<string, number> = allCitiesForFilters.reduce(
      (acc, city) => {
        const continent = city.country?.continentId;
        if (continent) {
          acc[continent] = (acc[continent] || 0) + 1;
        }
        return acc;
      },
      {} as Record<string, number>
    );

    const continents = Object.keys(continentCounts).map((continent) => ({
      continentId: continent,
      count: continentCounts[continent],
    }));

    return {
      amount,
      filters: {
        continents,
      },
      cities,
    };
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
