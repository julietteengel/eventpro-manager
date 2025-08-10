import axios from 'axios';
import { EventsQueryArgs, ProcessedEventsResponse, ProcessedEvent } from '../interfaces/IEvents.js';

export interface EventSearchParams {
  city: string;
  countryCode?: string;
  date?: string; // Format: YYYY-MM-DD
  genre?: 'Music' | 'Sports' | 'Arts' | 'Film' | 'Miscellaneous';
  radius?: number; // en miles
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

export class EventsFinder {
  private apiKey: string;
  private baseUrl = 'https://app.ticketmaster.com/discovery/v2/events.json';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
    if (!this.apiKey) {
      throw new Error('Ticketmaster API key is required');
    }
  }

  /**
   * Trouve des événements avec prix selon les critères donnés
   */
  async findEventsWithPrices(params: EventSearchParams): Promise<EventResult[]> {
    try {
      const searchParams = this.buildSearchParams(params);
      
      console.log(`🔍 Recherche d'événements à ${params.city}...`);
      
      const response = await axios.get(this.baseUrl, { params: searchParams });
      const events = this.parseEvents(response.data);
      
      console.log(`✅ ${events.length} événement(s) trouvé(s)`);
      
      // Filtrer par prix si spécifié
      if (params.priceRange) {
        return this.filterByPrice(events, params.priceRange);
      }
      
      return events;
      
    } catch (error: any) {
      console.error('❌ Erreur lors de la recherche:', error.message);
      throw new Error(`Failed to search events: ${error.message}`);
    }
  }

  /**
   * Construit les paramètres de recherche pour l'API
   */
  private buildSearchParams(params: EventSearchParams) {
    const searchParams: any = {
      apikey: this.apiKey,
      city: params.city,
      countryCode: params.countryCode || 'US',
      radius: params.radius || 50,
      size: Math.min(params.maxEvents || 50, 200),
      sort: 'date,asc'
    };

    // Date de recherche
    if (params.date) {
      const searchDate = new Date(params.date);
      const nextDay = new Date(searchDate);
      nextDay.setDate(searchDate.getDate() + 1);
      
      searchParams.startDateTime = searchDate.toISOString().split('T')[0] + 'T00:00:00Z';
      searchParams.endDateTime = nextDay.toISOString().split('T')[0] + 'T00:00:00Z';
    } else {
      // Par défaut: événements dans les 30 prochains jours
      const now = new Date();
      const futureDate = new Date();
      futureDate.setDate(now.getDate() + 30);
      
      searchParams.startDateTime = now.toISOString();
      searchParams.endDateTime = futureDate.toISOString();
    }

    // Genre d'événement
    if (params.genre) {
      searchParams.segmentName = params.genre;
    }

    return searchParams;
  }

  /**
   * Parse les événements de la réponse API
   */
  private parseEvents(data: any): EventResult[] {
    if (!data._embedded?.events) {
      return [];
    }

    return data._embedded.events.map((event: any) => {
      const venue = event._embedded?.venues?.[0];
      const classification = event.classifications?.[0];
      const priceRange = event.priceRanges?.[0];

      return {
        id: event.id,
        name: event.name,
        date: event.dates?.start?.localDate || 'Date TBD',
        time: event.dates?.start?.localTime,
        venue: {
          name: venue?.name || 'Venue TBD',
          address: venue?.address?.line1 || '',
          city: venue?.city?.name || '',
          country: venue?.country?.name || ''
        },
        prices: {
          min: priceRange?.min,
          max: priceRange?.max,
          currency: priceRange?.currency,
          display: this.formatPriceDisplay(priceRange)
        },
        category: classification?.segment?.name || 'General',
        genre: classification?.genre?.name,
        url: event.url || '',
        description: event.info
      };
    });
  }

  /**
   * Formate l'affichage des prix
   */
  private formatPriceDisplay(priceRange: any): string {
    if (!priceRange) {
      return 'Prix non disponible';
    }

    const { min, max, currency = 'USD' } = priceRange;

    if (min && max) {
      if (min === max) {
        return `${min} ${currency}`;
      } else {
        return `${min} - ${max} ${currency}`;
      }
    } else if (min) {
      return `À partir de ${min} ${currency}`;
    } else if (max) {
      return `Jusqu'à ${max} ${currency}`;
    }

    return 'Prix non disponible';
  }

  /**
   * Filtre les événements par fourchette de prix
   */
  private filterByPrice(events: EventResult[], priceRange: { min?: number; max?: number }): EventResult[] {
    return events.filter(event => {
      const eventMin = event.prices.min;
      const eventMax = event.prices.max;

      if (!eventMin && !eventMax) return true; // Garder si pas de prix

      if (priceRange.min && eventMax && eventMax < priceRange.min) return false;
      if (priceRange.max && eventMin && eventMin > priceRange.max) return false;

      return true;
    });
  }

  /**
   * Affiche les résultats de manière formatée
   */
  displayResults(events: EventResult[]): void {
    if (events.length === 0) {
      console.log('❌ Aucun événement trouvé');
      return;
    }

    console.log(`\n🎉 ${events.length} événement(s) trouvé(s):\n`);
    console.log('='.repeat(100));

    events.forEach((event, index) => {
      console.log(`\n${index + 1}. ${event.name}`);
      console.log(`   📅 Date: ${event.date}${event.time ? ` à ${event.time}` : ''}`);
      console.log(`   📍 Lieu: ${event.venue.name}, ${event.venue.city}`);
      console.log(`   💰 Prix: ${event.prices.display}`);
      console.log(`   🎭 Catégorie: ${event.category}${event.genre ? ` - ${event.genre}` : ''}`);
      if (event.description) {
        console.log(`   📝 Description: ${event.description.substring(0, 100)}...`);
      }
      console.log(`   🎫 Billets: ${event.url}`);
      console.log('-'.repeat(100));
    });
  }

  /**
   * Recherche rapide par ville et genre
   */
  async quickSearch(city: string, genre?: string, date?: string): Promise<EventResult[]> {
    const params: EventSearchParams = {
      city,
      genre: genre as any,
      date,
      maxEvents: 20
    };

    return this.findEventsWithPrices(params);
  }
}

// Fonction utilitaire pour usage direct
export async function findEvents(
  city: string,
  options: {
    countryCode?: string;
    date?: string;
    genre?: string;
    radius?: number;
    priceMax?: number;
    apiKey: string;
  }
): Promise<EventResult[]> {
  const finder = new EventsFinder(options.apiKey);
  
  const params: EventSearchParams = {
    city,
    countryCode: options.countryCode,
    date: options.date,
    genre: options.genre as any,
    radius: options.radius,
    priceRange: options.priceMax ? { max: options.priceMax } : undefined
  };

  return finder.findEventsWithPrices(params);
}

// Export pour utilisation dans d'autres modules
export default EventsFinder;