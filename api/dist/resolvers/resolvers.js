import { userQueries, productQueries, userConfigurationQueries, weatherQueries, aiQueries } from './queries/index.js';
import { userMutations, productMutations, userConfigurationMutations, aiMutations } from './mutations/index.js';
export const resolvers = {
    Query: {
        ...userQueries,
        ...productQueries,
        ...userConfigurationQueries,
        ...weatherQueries,
        ...aiQueries
    },
    Mutation: {
        ...userMutations,
        ...productMutations,
        ...userConfigurationMutations,
        ...aiMutations
    }
};
//# sourceMappingURL=resolvers.js.map