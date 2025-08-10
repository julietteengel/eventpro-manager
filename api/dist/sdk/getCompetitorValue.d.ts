import { IConfigOption } from '../interfaces/IProduct.js';
export interface ICompetitorEvent {
    id: string;
    name: string;
    date: string;
    venue: {
        name: string;
        city: string;
    };
    priceRange?: {
        min?: number;
        max?: number;
        currency?: string;
    };
}
/**
 * Calcula o preço ajustado baseado em eventos concorrentes próximos.
 * @param basePrice - Preço base do evento
 * @param competitorEvents - Lista de eventos concorrentes (mesma categoria, cidade e data)
 * @param config - Configuração de ajuste (IConfigOption)
 * @returns preço ajustado
 */
export declare function getCompetitorPrice(basePrice: number, competitorEvents: ICompetitorEvent[], config: IConfigOption): number;
