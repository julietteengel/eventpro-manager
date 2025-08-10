import {
  userQueries,
  productQueries,
  userConfigurationQueries,
  weatherQueries,
  aiQueries,
  eventsQueries,
  dynamicPriceQueries
} from './queries/index.js';
import {
  userMutations,
  productMutations,
  userConfigurationMutations,
  aiMutations,
  eventsMutations
} from './mutations/index.js';

export const resolvers = {
  Query: {
    ...userQueries,
    ...productQueries,
    ...userConfigurationQueries,
    ...weatherQueries,
    ...aiQueries,
    ...eventsQueries,
    ...dynamicPriceQueries
  },
  Mutation: {
    ...userMutations,
    ...productMutations,
    ...userConfigurationMutations,
    ...aiMutations,
    ...eventsMutations
  }
};