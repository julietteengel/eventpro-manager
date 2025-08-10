import axios from 'axios';
import dotenv from 'dotenv';
import { priceScraper } from './priceScraper.js';
dotenv.config();
export class EventsService {
    constructor() {
        this.baseUrl = 'https://app.ticketmaster.com/discovery/v2/events.json';
        this.apiKey = process.env.TICKETMASTER_API_KEY || '';
        if (!this.apiKey) {
            throw new Error('Ticketmaster API key is required. Please set TICKETMASTER_API_KEY environment variable.');
        }
    }
    async getEvents(args) {
        try {
            let url = `${this.baseUrl}?apikey=${this.apiKey}`;
            // Location parameters
            if (args.city) {
                url += `&city=${encodeURIComponent(args.city)}`;
            }
            if (args.countryCode) {
                url += `&countryCode=${args.countryCode}`;
            }
            if (args.latitude && args.longitude) {
                url += `&latlong=${args.latitude},${args.longitude}`;
            }
            // Debug: Log the URL being called
            console.log(`🔍 Ticketmaster API URL: ${url}`);
            // Date parameters
            if (args.startDateTime) {
                url += `&startDateTime=${args.startDateTime}`;
            }
            if (args.endDateTime) {
                url += `&endDateTime=${args.endDateTime}`;
            }
            // Search parameters
            if (args.keyword) {
                url += `&keyword=${encodeURIComponent(args.keyword)}`;
            }
            if (args.segmentName) {
                url += `&segmentName=${encodeURIComponent(args.segmentName)}`;
            }
            if (args.genreId) {
                url += `&genreId=${args.genreId}`;
            }
            // Location radius
            if (args.radius) {
                url += `&radius=${args.radius}`;
            }
            if (args.unit) {
                url += `&unit=${args.unit}`;
            }
            // Pagination
            const page = args.page || 0;
            const size = Math.min(args.size || 20, 200); // Max 200 per page
            url += `&page=${page}&size=${size}`;
            // Sorting
            if (args.sort) {
                url += `&sort=${args.sort}`;
            }
            const response = await axios.get(url);
            // Debug: Log the response
            console.log(`📊 Ticketmaster API Response:`, {
                totalElements: response.data.page?.totalElements || 0,
                eventsCount: response.data._embedded?.events?.length || 0,
                page: response.data.page
            });
            return this.processEventsData(response.data, args);
        }
        catch (error) {
            if (error.response) {
                switch (error.response.status) {
                    case 401:
                        throw new Error('Invalid Ticketmaster API key');
                    case 429:
                        throw new Error('API rate limit exceeded');
                    case 400:
                        throw new Error(`Invalid request parameters: ${error.response.data?.detail || error.message}`);
                    default:
                        throw new Error(`Ticketmaster API error: ${error.response.data?.detail || error.message}`);
                }
            }
            throw new Error(`Failed to fetch events data: ${error.message}`);
        }
    }
    processEventsData(data, queryArgs) {
        const events = data._embedded?.events?.map(event => {
            const venue = event._embedded.venues[0];
            const primaryClassification = event.classifications?.[0];
            const mainImage = event.images?.find(img => img.ratio === '16_9') || event.images?.[0];
            return {
                id: event.id,
                name: event.name,
                description: event.info,
                url: event.url,
                date: event.dates.start.localDate,
                time: event.dates.start.localTime,
                datetime: event.dates.start.dateTime,
                timezone: event.dates.timezone,
                status: event.dates.status.code,
                category: primaryClassification?.segment?.name || 'General',
                genre: primaryClassification?.genre?.name,
                subGenre: primaryClassification?.subGenre?.name,
                venue: {
                    name: venue.name,
                    address: venue.address?.line1 || '',
                    city: venue.city?.name || '',
                    state: venue.state?.name,
                    country: venue.country?.name || '',
                    postalCode: venue.postalCode || '',
                    coordinates: {
                        latitude: parseFloat(venue.location?.latitude || '0'),
                        longitude: parseFloat(venue.location?.longitude || '0')
                    }
                },
                priceRange: event.priceRanges?.[0] ? {
                    min: event.priceRanges[0].min,
                    max: event.priceRanges[0].max,
                    currency: event.priceRanges[0].currency
                } : undefined,
                images: event.images?.slice(0, 3).map(img => ({
                    url: img.url,
                    width: img.width,
                    height: img.height,
                    ratio: img.ratio
                })) || [],
                attractions: event._embedded.attractions?.map(attraction => ({
                    name: attraction.name,
                    id: attraction.id,
                    url: attraction.url
                }))
            };
        }) || [];
        return {
            events,
            pagination: {
                page: data.page.number,
                size: data.page.size,
                totalElements: data.page.totalElements,
                totalPages: data.page.totalPages
            },
            location: {
                city: queryArgs.city,
                country: queryArgs.countryCode,
                coordinates: queryArgs.latitude && queryArgs.longitude ? {
                    latitude: queryArgs.latitude,
                    longitude: queryArgs.longitude
                } : undefined
            }
        };
    }
    async getEventsByCity(city, countryCode, startDate, endDate, category) {
        const args = {
            city,
            countryCode,
            startDateTime: startDate,
            endDateTime: endDate,
            segmentName: category,
            sort: 'date,asc'
        };
        return this.getEvents(args);
    }
    async getEventsByCoordinates(latitude, longitude, radius = 25, startDate, endDate) {
        const args = {
            latitude,
            longitude,
            radius,
            startDateTime: startDate,
            endDateTime: endDate,
            sort: 'date,asc'
        };
        return this.getEvents(args);
    }
    async searchEvents(keyword, city, category, startDate) {
        const args = {
            keyword,
            city,
            segmentName: category,
            startDateTime: startDate,
            sort: 'relevance,desc'
        };
        return this.getEvents(args);
    }
    /**
     * Get detailed event information by ID
     */
    async getEventDetails(eventId) {
        try {
            const url = `https://app.ticketmaster.com/discovery/v2/events/${eventId}.json?apikey=${this.apiKey}`;
            console.log(`🔍 Fetching event details: ${url}`);
            const response = await axios.get(url);
            console.log(`💰 Event details price data:`, {
                name: response.data.name,
                priceRanges: response.data.priceRanges,
                ticketLimit: response.data.ticketLimit,
                pleaseNote: response.data.pleaseNote
            });
            return response.data;
        }
        catch (error) {
            console.error(`❌ Error fetching event details:`, error.message);
            throw new Error(`Failed to fetch event details: ${error.message}`);
        }
    }
    /**
     * Get events with scraped prices
     */
    async getEventsWithPrices(args) {
        try {
            // First get events normally
            const eventsResponse = await this.getEvents(args);
            // Extract URLs for price scraping
            const eventUrls = eventsResponse.events
                .filter(event => event.url)
                .slice(0, 5) // Limit to first 5 events to avoid overwhelming
                .map(event => event.url);
            if (eventUrls.length === 0) {
                return eventsResponse;
            }
            console.log(`🕷️ Scraping prices for ${eventUrls.length} events...`);
            // Scrape prices with delays
            const scrapedPrices = await priceScraper.scrapePricesWithDelay(eventUrls, 2000);
            // Update events with scraped prices
            const updatedEvents = eventsResponse.events.map((event, index) => {
                if (index < scrapedPrices.length && scrapedPrices[index]) {
                    const scrapedPrice = scrapedPrices[index];
                    if (scrapedPrice.price && !scrapedPrice.error) {
                        return {
                            ...event,
                            priceRange: {
                                min: scrapedPrice.price,
                                max: scrapedPrice.price,
                                currency: scrapedPrice.currency || 'BRL'
                            },
                            scrapedPriceInfo: {
                                type: scrapedPrice.type,
                                availability: scrapedPrice.availability
                            }
                        };
                    }
                }
                return event;
            });
            return {
                ...eventsResponse,
                events: updatedEvents,
                scrapedPrices
            };
        }
        catch (error) {
            console.error(`❌ Error getting events with prices:`, error.message);
            throw new Error(`Failed to fetch events with prices: ${error.message}`);
        }
    }
    // Helper methods for date formatting
    formatDate(date) {
        return date.toISOString().split('T')[0] + 'T00:00:00Z';
    }
    formatEndOfDay(date) {
        return date.toISOString().split('T')[0] + 'T23:59:59Z';
    }
    getDateRange(days) {
        const now = new Date();
        const end = new Date();
        end.setDate(now.getDate() + days);
        return {
            start: this.formatDate(now),
            end: this.formatEndOfDay(end)
        };
    }
}
// Export singleton instance
export const eventsService = new EventsService();
//# sourceMappingURL=eventsService.js.map