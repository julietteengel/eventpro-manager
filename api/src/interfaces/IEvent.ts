export interface IEvent {
  id: string;
  name: string;
  description: string;
  structuredDescription?: string; // novo campo não obrigatório
  date: string | Date;
  location: string;
  capacity: number;
  ticketsSold: number;
  basePrice: number;
  maxPrice?: number;
  minPrice?: number;
}