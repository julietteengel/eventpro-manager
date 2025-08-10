export interface PriceJobResult {
    processed: number;
    successful: number;
    failed: number;
    errors: string[];
}
export declare class PriceJobService {
    private isRunning;
    private jobQueue;
    /**
     * Start background price scraping for events
     */
    startPriceScraping(city: string, countryCode?: string, startDate?: string, endDate?: string): Promise<PriceJobResult>;
    /**
     * Process a single event for price scraping
     */
    private processSingleEvent;
    /**
     * Get cached price for an event
     */
    getCachedPrice(eventId: string): Promise<any>;
    /**
     * Process retry queue for failed price scrapings
     */
    processRetryQueue(): Promise<PriceJobResult>;
    /**
     * Get job status
     */
    getStatus(): {
        isRunning: boolean;
        queueLength: number;
    };
    /**
     * Get price scraping statistics
     */
    getStats(): Promise<{
        total: number;
        valid: number;
        failed: number;
        needsRetry: number;
        successRate: number;
    }>;
    private delay;
}
export declare const priceJobService: PriceJobService;
