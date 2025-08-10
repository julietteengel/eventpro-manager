import { ProcessedEventsResponse, EventsQueryArgs } from '../interfaces/IEvents.js';
import { ScrapedPrice } from './priceScraper.js';
export declare class EventsService {
    private readonly apiKey;
    private readonly baseUrl;
    constructor();
    getEvents(args: EventsQueryArgs): Promise<ProcessedEventsResponse>;
    private processEventsData;
    getEventsByCity(city: string, countryCode?: string, startDate?: string, endDate?: string, category?: string): Promise<ProcessedEventsResponse>;
    getEventsByCoordinates(latitude: number, longitude: number, radius?: number, startDate?: string, endDate?: string): Promise<ProcessedEventsResponse>;
    searchEvents(keyword: string, city?: string, category?: string, startDate?: string): Promise<ProcessedEventsResponse>;
    /**
     * Get detailed event information by ID
     */
    getEventDetails(eventId: string): Promise<any>;
    /**
     * Get events with scraped prices
     */
    getEventsWithPrices(args: EventsQueryArgs): Promise<ProcessedEventsResponse & {
        scrapedPrices?: ScrapedPrice[];
    }>;
    formatDate(date: Date): string;
    formatEndOfDay(date: Date): string;
    getDateRange(days: number): {
        start: string;
        end: string;
    };
}
export declare const eventsService: EventsService;
