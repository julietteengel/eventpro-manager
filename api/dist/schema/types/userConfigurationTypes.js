import { gql } from 'graphql-tag';
export const userConfigurationTypeDefs = gql `
  # User Configuration related types
  type TimeConfig {
    enabled: Boolean!
    peak_hours_config: PeakHoursConfig!
  }

  type UserConfiguration {
    id: ID!
    user_id: String!
    is_weather_enabled: ConfigOption!
    is_demand_enabled: ConfigOption!
    is_holidays_enabled: ConfigOption!
    is_gender_enabled: ConfigOption!
    is_time_enabled: TimeConfig!
    createdAt: String!
    updatedAt: String!
  }

  # Input types for user configuration mutations
  input TimeConfigInput {
    enabled: Boolean!
    peak_hours_config: PeakHoursConfigInput!
  }

  input CreateUserConfigurationInput {
    user_id: String!
    is_weather_enabled: ConfigOptionInput
    is_demand_enabled: ConfigOptionInput
    is_holidays_enabled: ConfigOptionInput
    is_gender_enabled: ConfigOptionInput
    is_time_enabled: TimeConfigInput
  }

  input UpdateUserConfigurationInput {
    is_weather_enabled: ConfigOptionInput
    is_demand_enabled: ConfigOptionInput
    is_holidays_enabled: ConfigOptionInput
    is_gender_enabled: ConfigOptionInput
    is_time_enabled: TimeConfigInput
  }

  extend type Query {
    # Get all user configurations
    userConfigurations: [UserConfiguration!]!

    # Get a user configuration by ID
    userConfiguration(id: ID!): UserConfiguration

    # Get a user configuration by user ID
    userConfigurationByUserId(user_id: String!): UserConfiguration
  }

  extend type Mutation {
    # Create a new user configuration
    createUserConfiguration(input: CreateUserConfigurationInput!): UserConfiguration!

    # Update a user configuration
    updateUserConfiguration(id: ID!, input: UpdateUserConfigurationInput!): UserConfiguration

    # Delete a user configuration
    deleteUserConfiguration(id: ID!): Boolean!
  }

  extend type Subscription {
    # Subscribe to new user configurations
    userConfigurationAdded: UserConfiguration!
  }
`;
//# sourceMappingURL=userConfigurationTypes.js.map