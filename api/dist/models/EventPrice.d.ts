import mongoose, { Document } from 'mongoose';
export interface EventPriceDocument extends Document {
    eventId: string;
    url: string;
    price?: number;
    currency?: string;
    priceType?: string;
    availability?: string;
    priceRange?: {
        min: number;
        max: number;
        allPrices?: number[];
    };
    scrapingMethod?: string;
    confidence?: number;
    lastScraped: Date;
    isValid: boolean;
    error?: string;
    retryCount: number;
    nextRetry?: Date;
    createdAt: Date;
    updatedAt: Date;
}
export declare const EventPrice: mongoose.Model<EventPriceDocument, {}, {}, {}, mongoose.Document<unknown, {}, EventPriceDocument, {}, {}> & EventPriceDocument & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
