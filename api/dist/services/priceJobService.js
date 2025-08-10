import { EventPrice } from '../models/EventPrice.js';
import { priceScraper } from './priceScraper.js';
import { eventsService } from './eventsService.js';
export class PriceJobService {
    constructor() {
        this.isRunning = false;
        this.jobQueue = [];
    }
    /**
     * Start background price scraping for events
     */
    async startPriceScraping(city, countryCode, startDate, endDate) {
        if (this.isRunning) {
            throw new Error('Price scraping job is already running');
        }
        this.isRunning = true;
        console.log(`🚀 Starting background price scraping for ${city}...`);
        const result = {
            processed: 0,
            successful: 0,
            failed: 0,
            errors: []
        };
        try {
            // First, get all events with date filtering
            const eventsResponse = await eventsService.getEventsByCity(city, countryCode, startDate, endDate);
            if (eventsResponse.events.length === 0) {
                console.log('📭 No events found to scrape prices for');
                return result;
            }
            console.log(`📋 Found ${eventsResponse.events.length} events to process`);
            // Process events in batches to avoid overwhelming
            const batchSize = 3;
            const events = eventsResponse.events.filter(event => event.url);
            for (let i = 0; i < events.length; i += batchSize) {
                const batch = events.slice(i, i + batchSize);
                console.log(`🔄 Processing batch ${Math.floor(i / batchSize) + 1}/${Math.ceil(events.length / batchSize)}`);
                const batchPromises = batch.map(event => this.processSingleEvent(event));
                const batchResults = await Promise.allSettled(batchPromises);
                batchResults.forEach((batchResult, index) => {
                    result.processed++;
                    if (batchResult.status === 'fulfilled') {
                        if (batchResult.value.success) {
                            result.successful++;
                        }
                        else {
                            result.failed++;
                            result.errors.push(batchResult.value.error || 'Unknown error');
                        }
                    }
                    else {
                        result.failed++;
                        result.errors.push(batchResult.reason?.message || 'Promise rejected');
                    }
                });
                // Brief pause between batches
                if (i + batchSize < events.length) {
                    console.log('⏳ Waiting 5 seconds before next batch...');
                    await this.delay(5000);
                }
            }
            console.log(`✅ Price scraping completed: ${result.successful}/${result.processed} successful`);
            return result;
        }
        catch (error) {
            console.error('❌ Price scraping job failed:', error.message);
            result.errors.push(error.message);
            return result;
        }
        finally {
            this.isRunning = false;
        }
    }
    /**
     * Process a single event for price scraping
     */
    async processSingleEvent(event) {
        try {
            const eventId = event.id;
            const url = event.url;
            console.log(`🔍 Processing event: ${event.name} (${eventId})`);
            // Check if we already have valid, recent price data
            let eventPrice = await EventPrice.findOne({ eventId });
            if (eventPrice && eventPrice.isValid && !eventPrice.isExpired()) {
                console.log(`💾 Using cached price for ${event.name}: ${eventPrice.price} ${eventPrice.currency}`);
                return { success: true };
            }
            // Create or update price record
            if (!eventPrice) {
                eventPrice = new EventPrice({
                    eventId,
                    url,
                    isValid: false
                });
            }
            // Scrape the price
            const scrapedPrice = await priceScraper.scrapeTicketmasterPrice(url);
            if (scrapedPrice.price && !scrapedPrice.error) {
                // Success - update the record
                eventPrice.markAsValid({
                    price: scrapedPrice.price,
                    currency: scrapedPrice.currency,
                    type: scrapedPrice.type,
                    availability: scrapedPrice.availability,
                    method: scrapedPrice.scrapingMethods || 'text',
                    confidence: scrapedPrice.confidence,
                    priceRange: scrapedPrice.priceRange
                });
                await eventPrice.save();
                console.log(`✅ Successfully scraped price for ${event.name}: ${scrapedPrice.price} ${scrapedPrice.currency}`);
                return { success: true };
            }
            else {
                // Failed - mark as failed
                eventPrice.markAsFailed(scrapedPrice.error || 'Unknown scraping error');
                await eventPrice.save();
                console.log(`❌ Failed to scrape price for ${event.name}: ${scrapedPrice.error}`);
                return { success: false, error: scrapedPrice.error };
            }
        }
        catch (error) {
            console.error(`❌ Error processing event ${event.name}:`, error.message);
            return { success: false, error: error.message };
        }
    }
    /**
     * Get cached price for an event
     */
    async getCachedPrice(eventId) {
        const eventPrice = await EventPrice.findValidPrice(eventId);
        if (!eventPrice || eventPrice.isExpired()) {
            return null;
        }
        return {
            min: eventPrice.priceRange?.min || eventPrice.price,
            max: eventPrice.priceRange?.max || eventPrice.price,
            currency: eventPrice.currency,
            type: eventPrice.priceType,
            availability: eventPrice.availability,
            lastUpdated: eventPrice.lastScraped,
            method: eventPrice.scrapingMethod,
            confidence: eventPrice.confidence
        };
    }
    /**
     * Process retry queue for failed price scrapings
     */
    async processRetryQueue() {
        if (this.isRunning) {
            throw new Error('Another job is already running');
        }
        this.isRunning = true;
        console.log('🔄 Processing retry queue for failed price scrapings...');
        const result = {
            processed: 0,
            successful: 0,
            failed: 0,
            errors: []
        };
        try {
            const retryItems = await EventPrice.getRetryQueue();
            console.log(`📋 Found ${retryItems.length} items to retry`);
            for (const eventPrice of retryItems) {
                result.processed++;
                try {
                    const scrapedPrice = await priceScraper.scrapeTicketmasterPrice(eventPrice.url);
                    if (scrapedPrice.price && !scrapedPrice.error) {
                        eventPrice.markAsValid({
                            price: scrapedPrice.price,
                            currency: scrapedPrice.currency,
                            type: scrapedPrice.type,
                            availability: scrapedPrice.availability,
                            method: scrapedPrice.ocrInfo ? 'ocr' : 'text',
                            confidence: scrapedPrice.ocrInfo?.confidence
                        });
                        result.successful++;
                    }
                    else {
                        eventPrice.markAsFailed(scrapedPrice.error || 'Retry failed');
                        result.failed++;
                        result.errors.push(`${eventPrice.eventId}: ${scrapedPrice.error}`);
                    }
                    await eventPrice.save();
                    // Small delay between retries
                    await this.delay(3000);
                }
                catch (error) {
                    result.failed++;
                    result.errors.push(`${eventPrice.eventId}: ${error.message}`);
                }
            }
            return result;
        }
        finally {
            this.isRunning = false;
        }
    }
    /**
     * Get job status
     */
    getStatus() {
        return {
            isRunning: this.isRunning,
            queueLength: this.jobQueue.length
        };
    }
    /**
     * Get price scraping statistics
     */
    async getStats() {
        const total = await EventPrice.countDocuments();
        const valid = await EventPrice.countDocuments({ isValid: true });
        const failed = await EventPrice.countDocuments({ isValid: false });
        const needsRetry = await EventPrice.countDocuments({
            nextRetry: { $lte: new Date() },
            retryCount: { $lt: 5 }
        });
        return {
            total,
            valid,
            failed,
            needsRetry,
            successRate: total > 0 ? Math.round((valid / total) * 100) : 0
        };
    }
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}
// Export singleton instance
export const priceJobService = new PriceJobService();
//# sourceMappingURL=priceJobService.js.map