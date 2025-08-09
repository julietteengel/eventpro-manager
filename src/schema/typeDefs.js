export const typeDefs = `#graphql
  # User type definition
  type User {
    id: ID!
    name: String!
    email: String!
    age: Int
  }

  # Input types for mutations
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

  # Query type - defines what clients can fetch
  type Query {
    # Get all users
    users: [User!]!

    # Get a user by ID
    user(id: ID!): User
  }

  # Mutation type - defines what clients can modify
  type Mutation {
    # Create a new user
    createUser(input: CreateUserInput!): User!

    # Update a user
    updateUser(id: ID!, input: UpdateUserInput!): User

    # Delete a user
    deleteUser(id: ID!): Boolean!
  }

  # Subscription type - for real-time updates (optional)
  type Subscription {
    # Subscribe to new users
    userAdded: User!
  }
`;