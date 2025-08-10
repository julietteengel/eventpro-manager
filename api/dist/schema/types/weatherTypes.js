import { gql } from 'graphql-tag';
export const weatherTypeDefs = gql `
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

  extend type Query {
    # Forecast queries (5-day forecast with 3-hour intervals, includes current weather as first item)
    forecast(input: WeatherInput!): WeatherForecast!
    forecastByCity(city: String!, units: String): WeatherForecast!
    forecastByCoordinates(lat: Float!, lon: Float!, units: String): WeatherForecast!
  }
`;
//# sourceMappingURL=weatherTypes.js.map