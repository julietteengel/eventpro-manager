export interface StartPriceScrapingArgs {
    city: string;
    countryCode?: string;
    startDate?: string;
    endDate?: string;
}
export declare const eventsMutations: {
    startPriceScraping: (parent: any, args: StartPriceScrapingArgs) => Promise<{
        success: boolean;
        message: string;
        processed: number;
        successful: number;
        failed: number;
        errors: any[];
    }>;
    clearPriceCache: () => Promise<{
        success: boolean;
        message: string;
        processed: number;
        successful: number;
        failed: number;
        errors: any[];
    }>;
};
