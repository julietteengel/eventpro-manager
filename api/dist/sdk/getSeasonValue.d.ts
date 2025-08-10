import { ISeasonConfig } from '../interfaces/IProduct.js';
import { PriceAdjustmentResult } from './interfaces/PriceAdjustmentResult.js';
/**
 * Determina a estação do ano baseada na data
 * @param date - Data para determinar a estação
 * @returns A estação correspondente à data
 */
export declare function getCurrentSeason(date?: Date): 'spring' | 'summer' | 'autumn' | 'winter';
/**
 * Calcula os detalhes do ajuste de preço baseado na configuração sazonal
 * @param seasonConfig - Configuração sazonal do produto
 * @param currentDate - Data atual (opcional, usa data atual se não fornecida)
 * @param basePrice - Preço base para cálculo (opcional, padrão 100)
 * @returns detalhes do ajuste de preço aplicado
 */
export declare function getSeasonAdjustment(seasonConfig: ISeasonConfig, currentDate?: Date, basePrice?: number): PriceAdjustmentResult;
/**
 * Calcula o multiplicador de preço baseado na configuração sazonal
 * @param seasonConfig - Configuração sazonal do produto
 * @param currentDate - Data atual (opcional, usa data atual se não fornecida)
 * @returns Multiplicador de preço (1.0 = sem alteração)
 */
export declare function getSeasonMultiplicator(seasonConfig: ISeasonConfig, currentDate?: Date): number;
/**
 * Função auxiliar para obter informações sobre quando a próxima mudança sazonal ocorrerá
 * @param currentDate - Data atual
 * @returns Informações sobre a próxima estação
 */
export declare function getNextSeasonInfo(currentDate?: Date): {
    nextSeason: 'spring' | 'summer' | 'autumn' | 'winter';
    daysUntilChange: number;
    changeDate: Date;
};
