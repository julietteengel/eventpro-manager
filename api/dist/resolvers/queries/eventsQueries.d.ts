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
export declare const eventsQueries: {
    events: (parent: any, args: {
        input: EventsQueryArgs;
    }) => Promise<import("../../interfaces/IEvents.js").ProcessedEventsResponse>;
    eventsByCity: (parent: any, args: EventsByCityArgs) => Promise<import("../../interfaces/IEvents.js").ProcessedEventsResponse>;
    eventsByCoordinates: (parent: any, args: EventsByCoordinatesArgs) => Promise<import("../../interfaces/IEvents.js").ProcessedEventsResponse>;
    searchEvents: (parent: any, args: SearchEventsArgs) => Promise<import("../../interfaces/IEvents.js").ProcessedEventsResponse>;
    eventDetails: (parent: any, args: EventDetailsArgs) => Promise<any>;
    eventsWithCachedPrices: (parent: any, args: EventsByCityArgs) => Promise<{
        events: {
            priceInfo: {
                type: any;
                availability: any;
                lastUpdated: any;
                method: any;
                confidence: any;
                allPrices: any;
            } | null;
            priceRange: {
                min: any;
                max: any;
                currency: any;
            } | undefined;
            id: string;
            name: string;
            description?: string;
            url: string;
            date: string;
            time?: string;
            datetime: string;
            timezone: string;
            status: string;
            category: string;
            genre?: string;
            subGenre?: string;
            venue: {
                name: string;
                address: string;
                city: string;
                state?: string;
                country: string;
                postalCode: string;
                coordinates: {
                    latitude: number;
                    longitude: number;
                };
            };
            images: Array<{
                url: string;
                width: number;
                height: number;
                ratio: string;
            }>;
            attractions?: Array<{
                name: string;
                id: string;
                url: string;
            }>;
        }[];
        pagination: {
            page: number;
            size: number;
            totalElements: number;
            totalPages: number;
        };
        location: {
            city?: string;
            country?: string;
            coordinates?: {
                latitude: number;
                longitude: number;
            };
        };
    }>;
    eventsWithPrices: (parent: any, args: EventsByCityArgs) => Promise<import("../../interfaces/IEvents.js").ProcessedEventsResponse & {
        scrapedPrices?: import("../../services/priceScraper.js").ScrapedPrice[];
    }>;
    priceScrapingStatus: () => Promise<{
        isRunning: boolean;
        queueLength: number;
        totalPrices: number;
        validPrices: number;
        failedPrices: number;
        needsRetry: number;
        successRate: number;
    }>;
};
