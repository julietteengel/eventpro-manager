export interface ScrapedPrice {
    price?: number;
    currency?: string;
    type?: string;
    availability?: string;
    priceRange?: {
        min: number;
        max: number;
        allPrices?: number[];
    };
    scrapingMethods?: string;
    error?: string;
}
export declare class PriceScraper {
    private readonly userAgent;
    /**
     * Scrape price from Ticketmaster event page using both text and OCR
     */
    scrapeTicketmasterPrice(url: string): Promise<ScrapedPrice>;
    /**
     * Extract prices from text content (VIP packages, visible prices)
     */
    private extractTextPrices;
    /**
     * Extract all prices from a text string
     */
    private extractPricesFromText;
    /**
     * Scrape prices from multiple URLs in parallel
     */
    scrapePrices(urls: string[]): Promise<ScrapedPrice[]>;
    /**
     * Add delay between requests to be respectful
     */
    private delay;
    /**
     * Scrape prices with delays between requests
     */
    scrapePricesWithDelay(urls: string[], delayMs?: number): Promise<ScrapedPrice[]>;
}
export declare const priceScraper: PriceScraper;
