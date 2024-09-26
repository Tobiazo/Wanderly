import {
  GraphQLFloat,
  GraphQLInt,
  GraphQLObjectType,
  GraphQLString,
} from "graphql";

const CityType = new GraphQLObjectType({
  name: "City",
  fields: () => ({
    name: { type: GraphQLString },
    latitude: { type: GraphQLFloat },
    longtitude: { type: GraphQLFloat },
    inhabitants: { type: GraphQLInt },
  }),
});

export default CityType;
