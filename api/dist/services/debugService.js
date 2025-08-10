import { EventPrice } from '../models/EventPrice.js';
export class DebugService {
    /**
     * Clear cached price for a specific event
     */
    async clearEventPriceCache(eventId) {
        try {
            const result = await EventPrice.deleteOne({ eventId });
            console.log(`🗑️ Cleared price cache for event ${eventId}: ${result.deletedCount} records deleted`);
            return result.deletedCount > 0;
        }
        catch (error) {
            console.error(`❌ Error clearing cache for event ${eventId}:`, error.message);
            return false;
        }
    }
    /**
     * Clear all cached prices for a city
     */
    async clearCityPriceCache(city) {
        try {
            // This is a simple approach - in production you'd want to link events to cities
            const result = await EventPrice.deleteMany({});
            console.log(`🗑️ Cleared ${result.deletedCount} cached prices`);
            return result.deletedCount;
        }
        catch (error) {
            console.error(`❌ Error clearing city cache:`, error.message);
            return 0;
        }
    }
    /**
     * Get cache info for debugging
     */
    async getCacheInfo() {
        try {
            const total = await EventPrice.countDocuments();
            const valid = await EventPrice.countDocuments({ isValid: true });
            const recent = await EventPrice.find().sort({ lastScraped: -1 }).limit(5);
            return {
                total,
                valid,
                recentEntries: recent.map(entry => ({
                    eventId: entry.eventId,
                    price: entry.price,
                    currency: entry.currency,
                    lastScraped: entry.lastScraped,
                    isValid: entry.isValid
                }))
            };
        }
        catch (error) {
            console.error(`❌ Error getting cache info:`, error.message);
            return { error: error.message };
        }
    }
}
export const debugService = new DebugService();
//# sourceMappingURL=debugService.js.map