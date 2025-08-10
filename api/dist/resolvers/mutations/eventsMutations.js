import { priceJobService } from '../../services/priceJobService.js';
export const eventsMutations = {
    // Start background price scraping job for a city with optional date range
    startPriceScraping: async (parent, args) => {
        try {
            const result = await priceJobService.startPriceScraping(args.city, args.countryCode, args.startDate, args.endDate);
            return {
                success: true,
                message: `Price scraping started for ${args.city}`,
                processed: result.processed,
                successful: result.successful,
                failed: result.failed,
                errors: result.errors
            };
        }
        catch (error) {
            return {
                success: false,
                message: `Failed to start price scraping: ${error.message}`,
                processed: 0,
                successful: 0,
                failed: 0,
                errors: [error.message]
            };
        }
    },
    // Clear price cache for debugging
    clearPriceCache: async () => {
        try {
            // Import EventPrice model dynamically to clear cache
            const { EventPrice } = await import('../../models/EventPrice.js');
            const deleteResult = await EventPrice.deleteMany({});
            return {
                success: true,
                message: `Cleared ${deleteResult.deletedCount} price cache entries`,
                processed: deleteResult.deletedCount,
                successful: deleteResult.deletedCount,
                failed: 0,
                errors: []
            };
        }
        catch (error) {
            return {
                success: false,
                message: `Failed to clear price cache: ${error.message}`,
                processed: 0,
                successful: 0,
                failed: 0,
                errors: [error.message]
            };
        }
    }
};
//# sourceMappingURL=eventsMutations.js.map