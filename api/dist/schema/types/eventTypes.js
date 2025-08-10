import { gql } from 'graphql-tag';
export const eventTypeDefs = gql `
  type Event {
    id: ID!
    name: String!
    description: String!
    structuredDescription: String
    date: String!
    location: String!
    capacity: Int!
    ticketsSold: Int!
    basePrice: Float!
    maxPrice: Float
    minPrice: Float
  }

  input CreateEventInput {
    name: String!
    description: String!
    structuredDescription: String
    date: String!
    location: String!
    capacity: Int!
    ticketsSold: Int!
    basePrice: Float!
    maxPrice: Float
    minPrice: Float
  }

  input UpdateEventInput {
    name: String
    description: String
    structuredDescription: String
    date: String
    location: String
    capacity: Int
    ticketsSold: Int
    basePrice: Float
    maxPrice: Float
    minPrice: Float
  }

  extend type Query {
    events: [Event!]!
    event(id: ID!): Event
  }

  extend type Mutation {
    createEvent(input: CreateEventInput!): Event!
    updateEvent(id: ID!, input: UpdateEventInput!): Event
    deleteEvent(id: ID!): Boolean!
  }
`;
//# sourceMappingURL=eventTypes.js.map