import { gql } from 'graphql-tag';
export const baseTypeDefs = gql `
  # Base Query, Mutation, and Subscription types
  type Query {
    _empty: String
  }

  type Mutation {
    _empty: String
  }

  type Subscription {
    _empty: String
  }
`;
//# sourceMappingURL=baseTypes.js.map