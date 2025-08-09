import { userQueries, productQueries, userConfigurationQueries, weatherQueries } from './queries/index.js';
import { userMutations, productMutations, userConfigurationMutations } from './mutations/index.js';
export const resolvers = {
    Query: {
        ...userQueries,
        ...productQueries,
        ...userConfigurationQueries,
        ...weatherQueries
    },
    Mutation: {
        ...userMutations,
        ...productMutations,
        ...userConfigurationMutations
    }
};
//# sourceMappingURL=resolvers.js.map