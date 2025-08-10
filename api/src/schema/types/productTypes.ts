import { gql } from 'graphql-tag';

export const productTypeDefs = gql`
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
    image: String
    base_price: Float!
    current_price: Float!
    max_price: Float
    min_price: Float
    product_event_date: String
    stock: Int!
    price_options: PriceOptions!
    price_setting: PriceSetting!
    createdAt: String!
    updatedAt: String!
  }

  # Input types for product mutations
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
    image: String
    base_price: Float!
    current_price: Float
    max_price: Float
    min_price: Float
    product_event_date: String
    stock: Int
    price_options: PriceOptionsInput
    price_setting: PriceSettingInput
  }

  input UpdateProductInput {
    name: String
    description: String
    base_price: Float
    current_price: Float
    max_price: Float
    min_price: Float
    product_event_date: String
    stock: Int
    price_options: PriceOptionsInput
    price_setting: PriceSettingInput
  }

  extend type Query {
    # Get all products
    products: [Product!]!

    # Get a product by ID
    product(id: ID!): Product
  }

  extend type Mutation {
    # Create a new product
    createProduct(input: CreateProductInput!): Product!

    # Update a product
    updateProduct(id: ID!, input: UpdateProductInput!): Product

    # Delete a product
    deleteProduct(id: ID!): Boolean!
  }

  extend type Subscription {
    # Subscribe to new products
    productAdded: Product!
  }
`;
