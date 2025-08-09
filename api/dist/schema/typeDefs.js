import { gql } from 'graphql-tag';
export const typeDefs = gql `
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

  # Product related types
  type PriceOptions {
    increase_amount: Float!
    increase_type: String!
  }

  type ConfigOption {
    type: String!
    value: Float!
    type_unit: String!
  }

  type PeakHours {
    start: String!
    end: String!
  }

  type PeakHoursConfig {
    type: String!
    value: Float!
    type_unit: String!
    peak_days: [String!]!
    peak_hours: PeakHours!
  }

  type PriceSetting {
    weather: ConfigOption!
    demand: ConfigOption!
    holidays: ConfigOption!
    gender: ConfigOption!
    is_peak_hours_enabled: Boolean!
    peak_hours: PeakHoursConfig!
    is_time_enabled: Boolean!
    time_config: PeakHoursConfig!
  }

  type Product {
    id: ID!
    name: String!
    description: String!
    base_price: Float!
    current_price: Float!
    stock: Int!
    price_options: PriceOptions!
    price_setting: PriceSetting!
    createdAt: String!
    updatedAt: String!
  }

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

  input PriceOptionsInput {
    increase_amount: Float!
    increase_type: String!
  }

  input ConfigOptionInput {
    type: String!
    value: Float!
    type_unit: String!
  }

  input PeakHoursInput {
    start: String!
    end: String!
  }

  input PeakHoursConfigInput {
    type: String!
    value: Float!
    type_unit: String!
    peak_days: [String!]!
    peak_hours: PeakHoursInput!
  }

  input PriceSettingInput {
    weather: ConfigOptionInput
    demand: ConfigOptionInput
    holidays: ConfigOptionInput
    gender: ConfigOptionInput
    is_peak_hours_enabled: Boolean
    peak_hours: PeakHoursConfigInput
    is_time_enabled: Boolean
    time_config: PeakHoursConfigInput
  }

  input CreateProductInput {
    name: String!
    description: String!
    base_price: Float!
    current_price: Float
    stock: Int
    price_options: PriceOptionsInput
    price_setting: PriceSettingInput
  }

  input UpdateProductInput {
    name: String
    description: String
    base_price: Float
    current_price: Float
    stock: Int
    price_options: PriceOptionsInput
    price_setting: PriceSettingInput
  }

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

  # Query type - defines what clients can fetch
  type Query {
    # Get all users
    users: [User!]!

    # Get a user by ID
    user(id: ID!): User

    # Get all products
    products: [Product!]!

    # Get a product by ID
    product(id: ID!): Product

    # Get all user configurations
    userConfigurations: [UserConfiguration!]!

    # Get a user configuration by ID
    userConfiguration(id: ID!): UserConfiguration

    # Get a user configuration by user ID
    userConfigurationByUserId(user_id: String!): UserConfiguration

    # Forecast queries (5-day forecast with 3-hour intervals, includes current weather as first item)
    forecast(input: WeatherInput!): WeatherForecast!
    forecastByCity(city: String!, units: String): WeatherForecast!
    forecastByCoordinates(lat: Float!, lon: Float!, units: String): WeatherForecast!
  }

  # Mutation type - defines what clients can modify
  type Mutation {
    # Create a new user
    createUser(input: CreateUserInput!): User!

    # Update a user
    updateUser(id: ID!, input: UpdateUserInput!): User

    # Delete a user
    deleteUser(id: ID!): Boolean!

    # Create a new product
    createProduct(input: CreateProductInput!): Product!

    # Update a product
    updateProduct(id: ID!, input: UpdateProductInput!): Product

    # Delete a product
    deleteProduct(id: ID!): Boolean!

    # Create a new user configuration
    createUserConfiguration(input: CreateUserConfigurationInput!): UserConfiguration!

    # Update a user configuration
    updateUserConfiguration(id: ID!, input: UpdateUserConfigurationInput!): UserConfiguration

    # Delete a user configuration
    deleteUserConfiguration(id: ID!): Boolean!
  }

  # Weather related types
  type Coordinates {
    lon: Float!
    lat: Float!
  }


  type ForecastItem {
    datetime: String!
    timestamp: Int!
    temperature: Float!
    feels_like: Float!
    humidity: Int!
    pressure: Int!
    description: String!
    main: String!
    wind_speed: Float!
    wind_direction: Int!
    clouds: Int!
    visibility: Int!
    rain_1h: Float
    rain_3h: Float
    snow_1h: Float
    snow_3h: Float
    precipitation_probability: Float!
  }

  type WeatherForecast {
    city: String!
    country: String!
    coordinates: Coordinates!
    forecasts: [ForecastItem!]!
    units: String!
  }

  # Weather input types
  input WeatherInput {
    city: String
    lat: Float
    lon: Float
    units: String
  }

  # Subscription type - for real-time updates (optional)
  type Subscription {
    # Subscribe to new users
    userAdded: User!

    # Subscribe to new products
    productAdded: Product!

    # Subscribe to new user configurations
    userConfigurationAdded: UserConfiguration!
  }
`;
//# sourceMappingURL=typeDefs.js.map