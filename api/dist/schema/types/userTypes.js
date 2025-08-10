import { gql } from 'graphql-tag';
export const userTypeDefs = gql `
  # User type definition
  type User {
    id: ID!
    name: String!
    email: String!
    age: Int!
    Posts: [Post!]!
  }

  # Post type definition
  type Post {
    id: ID!
    title: String!
    content: String!
  }

  # Input types for user mutations
  input CreateUserInput {
    name: String!
    email: String!
    age: Int
  }

  input UpdateUserInput {
    name: String
    email: String
    age: Int
  }

  extend type Query {
    # Get all users
    users: [User!]!

    # Get a user by ID
    user(id: ID!): User
  }

  extend type Mutation {
    # Create a new user
    createUser(input: CreateUserInput!): User!

    # Update a user
    updateUser(id: ID!, input: UpdateUserInput!): User

    # Delete a user
    deleteUser(id: ID!): Boolean!
  }

  extend type Subscription {
    # Subscribe to new users
    userAdded: User!
  }
`;
//# sourceMappingURL=userTypes.js.map