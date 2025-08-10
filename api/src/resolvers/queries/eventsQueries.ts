import { eventsService } from '../../services/eventsService.js';
import { priceJobService } from '../../services/priceJobService.js';
import { EventsQueryArgs } from '../../interfaces/IEvents.js';

export interface EventDetailsArgs {
  id: string;
}

export interface EventsByCityArgs {
  city: string;
  countryCode?: string;
  startDate?: string;
  endDate?: string;
  category?: string;
}

export interface EventsByCoordinatesArgs {
  lat: number;
  lon: number;
  radius?: number;
  startDate?: string;
  endDate?: string;
}

export interface SearchEventsArgs {
  keyword: string;
  city?: string;
  category?: string;
  startDate?: string;
}

export const eventsQueries = {
  // Get events using input object
  events: async (parent: any, args: { input: EventsQueryArgs }) => {
    try {
      return await eventsService.getEvents(args.input);
    } catch (error: any) {
      throw new Error(`Error fetching events: ${error.message}`);
    }
  },

  // Get events by city
  eventsByCity: async (parent: any, args: EventsByCityArgs) => {
    try {
      return await eventsService.getEventsByCity(
        args.city,
        args.countryCode,
        args.startDate,
        args.endDate
      );
    } catch (error: any) {
      throw new Error(`Error fetching events for ${args.city}: ${error.message}`);
    }
  },

  // Get events by coordinates
  eventsByCoordinates: async (parent: any, args: EventsByCoordinatesArgs) => {
    try {
      return await eventsService.getEventsByCoordinates(
        args.lat,
        args.lon,
        args.radius,
        args.startDate,
        args.endDate
      );
    } catch (error: any) {
      throw new Error(`Error fetching events by coordinates: ${error.message}`);
    }
  },

  // Search events by keyword
  searchEvents: async (parent: any, args: SearchEventsArgs) => {
    try {
      return await eventsService.searchEvents(
        args.keyword,
        args.city,
        args.category,
        args.startDate
      );
    } catch (error: any) {
      throw new Error(`Error searching events: ${error.message}`);
    }
  },

  // Get detailed event information by ID
  eventDetails: async (parent: any, args: EventDetailsArgs) => {
    try {
      return await eventsService.getEventDetails(args.id);
    } catch (error: any) {
      throw new Error(`Error fetching event details: ${error.message}`);
    }
  },

  // Get events with cached prices (fast - returns immediately with cached data)
  eventsWithCachedPrices: async (parent: any, args: EventsByCityArgs) => {
    try {
      const eventsResponse = await eventsService.getEventsByCity(
        args.city,
        args.countryCode,
        args.startDate,
        args.endDate,
        args.category
      );

      // Add cached price info to each event
      const eventsWithPrices = await Promise.all(
        eventsResponse.events.map(async (event) => {
          const cachedPrice = await priceJobService.getCachedPrice(event.id);
          
          return {
            ...event,
            priceInfo: cachedPrice ? {
              type: cachedPrice.type,
              availability: cachedPrice.availability,
              lastUpdated: cachedPrice.lastUpdated,
              method: cachedPrice.method,
              confidence: cachedPrice.confidence,
              allPrices: cachedPrice.allPrices || []
            } : null,
            priceRange: cachedPrice ? {
              min: cachedPrice.min,
              max: cachedPrice.max,
              currency: cachedPrice.currency
            } : event.priceRange
          };
        })
      );

      return {
        ...eventsResponse,
        events: eventsWithPrices
      };
    } catch (error: any) {
      throw new Error(`Error fetching events with cached prices for ${args.city}: ${error.message}`);
    }
  },

  // Get events with scraped prices (slower but with real prices)
  eventsWithPrices: async (parent: any, args: EventsByCityArgs) => {
    try {
      return await eventsService.getEventsWithPrices({
        city: args.city,
        countryCode: args.countryCode,
        startDateTime: args.startDate,
        endDateTime: args.endDate,
        segmentName: args.category
      });
    } catch (error: any) {
      throw new Error(`Error fetching events with prices for ${args.city}: ${error.message}`);
    }
  },

  // Get price scraping job status and statistics
  priceScrapingStatus: async () => {
    try {
      const status = priceJobService.getStatus();
      const stats = await priceJobService.getStats();
      
      return {
        isRunning: status.isRunning,
        queueLength: status.queueLength,
        totalPrices: stats.total,
        validPrices: stats.valid,
        failedPrices: stats.failed,
        needsRetry: stats.needsRetry,
        successRate: stats.successRate
      };
    } catch (error: any) {
      throw new Error(`Error fetching price scraping status: ${error.message}`);
    }
  }
};