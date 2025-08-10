import { gql } from 'graphql-tag';
export const eventsTypeDefs = gql `
  # Events related types
  type EventVenue {
    name: String!
    address: String!
    city: String!
    state: String
    country: String!
    postalCode: String!
    coordinates: Coordinates!
  }

  type EventPriceRange {
    min: Float!
    max: Float!
    currency: String!
  }
  
  type EventPriceInfo {
    type: String
    availability: String
    lastUpdated: String
    method: String
    confidence: Float
    allPrices: [Float!]
  }

  type EventImage {
    url: String!
    width: Int!
    height: Int!
    ratio: String!
  }

  type EventAttraction {
    name: String!
    id: String!
    url: String!
  }

  type Event {
    id: String!
    name: String!
    description: String
    url: String!
    date: String!
    time: String
    datetime: String!
    timezone: String!
    status: String!
    category: String!
    genre: String
    subGenre: String
    venue: EventVenue!
    priceRange: EventPriceRange
    priceInfo: EventPriceInfo
    images: [EventImage!]!
    attractions: [EventAttraction!]
  }

  type EventsPagination {
    page: Int!
    size: Int!
    totalElements: Int!
    totalPages: Int!
  }

  type EventsLocation {
    city: String
    country: String
    coordinates: Coordinates
  }

  type EventsResponse {
    events: [Event!]!
    pagination: EventsPagination!
    location: EventsLocation!
  }

  # Events input types
  input EventsInput {
    city: String
    countryCode: String
    startDateTime: String
    endDateTime: String
    keyword: String
    segmentName: String
    genreId: String
    radius: Int
    unit: String
    page: Int
    size: Int
    sort: String
    latitude: Float
    longitude: Float
  }

  # Raw event details for testing prices
  type EventDetailsRaw {
    name: String
    id: String
    url: String
    priceRanges: String  # JSON string for now
    pleaseNote: String
    ticketLimit: String
  }

  # Price scraping job result
  type PriceJobResult {
    success: Boolean!
    message: String!
    processed: Int!
    successful: Int!
    failed: Int!
    errors: [String!]!
  }

  # Price scraping status and statistics
  type PriceScrapingStatus {
    isRunning: Boolean!
    queueLength: Int!
    totalPrices: Int!
    validPrices: Int!
    failedPrices: Int!
    needsRetry: Int!
    successRate: Int!
  }

  extend type Query {
    # Events queries (International - Ticketmaster)
    events(input: EventsInput!): EventsResponse!
    eventsByCity(city: String!, countryCode: String, startDate: String, endDate: String, category: String): EventsResponse!
    eventsByCoordinates(lat: Float!, lon: Float!, radius: Int, startDate: String, endDate: String): EventsResponse!
    searchEvents(keyword: String!, city: String, category: String, startDate: String): EventsResponse!
    
    # Get detailed event information by ID (for testing price data)
    eventDetails(id: String!): EventDetailsRaw
    
    # Get events with cached prices (fast - returns immediately with cached data)
    eventsWithCachedPrices(city: String!, countryCode: String, startDate: String, endDate: String, category: String): EventsResponse!
    
    # Get events with scraped prices (slower but with real prices)
    eventsWithPrices(city: String!, countryCode: String, startDate: String, endDate: String, category: String): EventsResponse!
    
    # Get price scraping job status and statistics
    priceScrapingStatus: PriceScrapingStatus!
  }

  extend type Mutation {
    # Start background price scraping job for a city with optional date range
    startPriceScraping(city: String!, countryCode: String, startDate: String, endDate: String): PriceJobResult!
    
    # Clear price cache for debugging
    clearPriceCache: PriceJobResult!
  }
`;
//# sourceMappingURL=eventsTypes.js.map