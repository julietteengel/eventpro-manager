import { userQueries, productQueries, userConfigurationQueries, weatherQueries, aiQueries, eventsQueries } from './queries/index.js';
import { userMutations, productMutations, userConfigurationMutations, aiMutations, eventsMutations } from './mutations/index.js';
export const resolvers = {
    Query: {
        ...userQueries,
        ...productQueries,
        ...userConfigurationQueries,
        ...weatherQueries,
        ...aiQueries,
        ...eventsQueries
    },
    Mutation: {
        ...userMutations,
        ...productMutations,
        ...userConfigurationMutations,
        ...aiMutations,
        ...eventsMutations
    }
};
//# sourceMappingURL=resolvers.js.map