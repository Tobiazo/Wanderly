
import {
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLString,
  GraphQLList,
  GraphQLFloat,
  GraphQLInt,
} from "graphql";
import dbService from "@/db/index"; 
import city from "@/db/schema/City/City"; 


const CityType = new GraphQLObjectType({
  name: "City",
  fields: () => ({
    name: { type: GraphQLString },        
    lat: { type: GraphQLFloat },          
    long: { type: GraphQLFloat },         
    inhabitants: { type: GraphQLInt },    
  }),
});


const RootQuery = new GraphQLObjectType({
  name: "RootQueryType",
  fields: {
    cities: { 
      type: new GraphQLList(CityType),
      resolve: async () => {
        return await dbService.select().from(city);
      },
    },
  },
});


export default new GraphQLSchema({
  query: RootQuery,
});
