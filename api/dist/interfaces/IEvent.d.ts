export interface IEvent {
    id: string;
    name: string;
    description: string;
    structuredDescription?: string;
    date: string | Date;
    location: string;
    capacity: number;
    ticketsSold: number;
    basePrice: number;
    maxPrice?: number;
    minPrice?: number;
}
