import { GraphQLObjectType, GraphQLSchema } from "graphql";
import { getCities, getCity, getCityAmount } from "./city/queries";
import { getCountries } from "./country/queries";
import { getContinents } from "./continent/queries";
import { getCommentsByCityId } from "./comment/queries";
import { getUser } from "./user/queries";
import { userLogin, userLogout, userSignUp } from "./session/mutations";
import { updateVisitedCities, updateWantToVisit } from "./user/mutations";
import {
  createComment,
  deleteComment,
  updateComment,
} from "./comment/mutations";

export const RootQuery = new GraphQLObjectType({
  name: "RootQueryType",
  fields: {
    continents: getContinents,
    countries: getCountries,
    cities: getCities,
    city: getCity,
    cityAmount: getCityAmount,
    comments: getCommentsByCityId,
    user: getUser,
  },
});

export const Mutation = new GraphQLObjectType({
  name: "Mutation",
  fields: {
    login: userLogin,
    signup: userSignUp,
    logout: userLogout,
    updateVisitedCity: updateVisitedCities,
    updateWantToVisitCity: updateWantToVisit,
    createComment: createComment,
    deleteComment: deleteComment,
    updateComment: updateComment,
  },
});

export const schema = new GraphQLSchema({
  query: RootQuery,
  mutation: Mutation,
});
