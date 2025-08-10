import {
  userQueries,
  productQueries,
  userConfigurationQueries,
  weatherQueries,
  aiQueries,
  dynamicPriceQueries
} from './queries/index.js';
import {
  userMutations,
  productMutations,
  userConfigurationMutations,
  aiMutations
} from './mutations/index.js';

export const resolvers = {
  Query: {
    ...userQueries,
    ...productQueries,
    ...userConfigurationQueries,
    ...weatherQueries,
    ...aiQueries,
    ...dynamicPriceQueries
  },
  Mutation: {
    ...userMutations,
    ...productMutations,
    ...userConfigurationMutations,
    ...aiMutations
  }
};