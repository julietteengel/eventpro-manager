import { gql } from 'graphql-tag';

export const dynamicPriceTypeDefs = gql`
  # Dynamic pricing related types

  # Input types for dynamic pricing calculation
  input DynamicPriceWeatherInput {
    main: String!
    description: String!
    temperature: Float!
    feels_like: Float!
    wind_speed: Float!
    humidity: Float!
    datetime: String!
    timestamp: Float!
    pressure: Float!
    wind_direction: Float!
    visibility: Float!
    clouds: Float!
    precipitation_probability: Float!
    rain_1h: Float
    rain_3h: Float
    snow_1h: Float
    snow_3h: Float
  }

  input DynamicPriceWeatherDataInput {
    today: DynamicPriceWeatherInput!
    yesterday: DynamicPriceWeatherInput!
  }

  input DynamicPriceSalesExpectationInput {
    untilDate: String!
    expectedPercent: Float!
    action: ConfigOptionInput!
  }

  input DynamicPriceLocationInput {
    country: String
    state: String
    city: String
  }

  input DynamicPriceInput {
    productId: ID!
    reservationDate: String
    currentDate: String
    weatherData: DynamicPriceWeatherDataInput
    ticketsSold: Int
    totalCapacity: Int
    salesExpectationBreakpoints: [DynamicPriceSalesExpectationInput!]
    location: DynamicPriceLocationInput
    userGender: String
  }

  # Output types for dynamic pricing results
  type PriceAdjustmentResult {
    basePrice: Float!
    adjustedPrice: Float!
    adjustmentValue: Float!
    adjustmentPercent: Float!
    multiplier: Float!
    wasAdjusted: Boolean!
    adjustmentType: String!
  }

  type AppliedMultipliers {
    weather: Float
    demand: Float
    holidays: Float
    season: Float
    peakHours: Float
    timeConfig: Float
    gender: Float
  }

  type AdjustmentDetails {
    weather: PriceAdjustmentResult
    demand: PriceAdjustmentResult
    holidays: PriceAdjustmentResult
    season: PriceAdjustmentResult
    peakHours: PriceAdjustmentResult
    timeConfig: PriceAdjustmentResult
    gender: PriceAdjustmentResult
  }

  type PriceBreakdown {
    base: Float!
    afterWeather: Float
    afterDemand: Float
    afterHolidays: Float
    afterSeason: Float
    afterPeakHours: Float
    afterTimeConfig: Float
    afterGender: Float
  }

  type DynamicPriceResult {
    product: Product!
    originalPrice: Float!
    finalPrice: Float!
    totalAdjustmentValue: Float!
    totalAdjustmentPercent: Float!
    appliedMultipliers: AppliedMultipliers!
    adjustmentDetails: AdjustmentDetails!
    breakdown: PriceBreakdown!
  }

  # Add input for ConfigOption if not already defined
  input ConfigOptionInput {
    type: String!
    value: Float!
    type_unit: String!
  }

  extend type Query {
    # Calculate dynamic price for a product
    calculateDynamicPrice(input: DynamicPriceInput!): DynamicPriceResult!

    # Calculate dynamic price for a product with input
    calculateDynamicPriceWithInput(input: DynamicPriceInput!): DynamicPriceResult!

    # Calculate dynamic price with mock data for testing
    calculateDynamicPriceMock(productId: ID!): DynamicPriceResult!
  }
`;
