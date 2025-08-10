export declare class DebugService {
    /**
     * Clear cached price for a specific event
     */
    clearEventPriceCache(eventId: string): Promise<boolean>;
    /**
     * Clear all cached prices for a city
     */
    clearCityPriceCache(city: string): Promise<number>;
    /**
     * Get cache info for debugging
     */
    getCacheInfo(): Promise<any>;
}
export declare const debugService: DebugService;
