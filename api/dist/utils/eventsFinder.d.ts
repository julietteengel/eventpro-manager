export interface EventSearchParams {
    city: string;
    countryCode?: string;
    date?: string;
    genre?: 'Music' | 'Sports' | 'Arts' | 'Film' | 'Miscellaneous';
    radius?: number;
    maxEvents?: number;
    priceRange?: {
        min?: number;
        max?: number;
    };
}
export interface EventResult {
    id: string;
    name: string;
    date: string;
    time?: string;
    venue: {
        name: string;
        address: string;
        city: string;
        country: string;
    };
    prices: {
        min?: number;
        max?: number;
        currency?: string;
        display: string;
    };
    category: string;
    genre?: string;
    url: string;
    description?: string;
}
export declare class EventsFinder {
    private apiKey;
    private baseUrl;
    constructor(apiKey: string);
    /**
     * Trouve des événements avec prix selon les critères donnés
     */
    findEventsWithPrices(params: EventSearchParams): Promise<EventResult[]>;
    /**
     * Construit les paramètres de recherche pour l'API
     */
    private buildSearchParams;
    /**
     * Parse les événements de la réponse API
     */
    private parseEvents;
    /**
     * Formate l'affichage des prix
     */
    private formatPriceDisplay;
    /**
     * Filtre les événements par fourchette de prix
     */
    private filterByPrice;
    /**
     * Affiche les résultats de manière formatée
     */
    displayResults(events: EventResult[]): void;
    /**
     * Recherche rapide par ville et genre
     */
    quickSearch(city: string, genre?: string, date?: string): Promise<EventResult[]>;
}
export declare function findEvents(city: string, options: {
    countryCode?: string;
    date?: string;
    genre?: string;
    radius?: number;
    priceMax?: number;
    apiKey: string;
}): Promise<EventResult[]>;
export default EventsFinder;
