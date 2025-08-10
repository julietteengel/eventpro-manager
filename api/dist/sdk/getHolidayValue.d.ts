import { IConfigOption } from '../interfaces/IProduct.js';
import { PriceAdjustmentResult } from './interfaces/PriceAdjustmentResult.js';
/**
 * Calcula os detalhes do ajuste de preço baseado em feriados e finais de semana.
 * @param location - Localização (país, estado, cidade)
 * @param config - Configuração de preços (IConfigOption)
 * @param targetDate - Data para verificar (Date object ou string 'YYYY-MM-DD')
 * @param basePrice - Preço base para cálculo (opcional, padrão 100)
 * @returns detalhes do ajuste de preço aplicado
 */
export declare function getHolidayAdjustment(location: {
    country?: string;
    state?: string;
    city?: string;
}, config: IConfigOption, targetDate: Date | string, basePrice?: number): PriceAdjustmentResult;
/**
 * Calcula o multiplicador de preço baseado em feriados e finais de semana.
 * @param config - Configuração de preços (IConfigOption)
 * @param holidayConfig - Configuração de feriados e breakpoints
 * @param targetDate - Data para verificar (Date object ou string 'YYYY-MM-DD')
 * @returns multiplicador para aplicar ao preço base
 */
export declare function getHolidayMultiplicator(location: {
    country?: string;
    state?: string;
    city?: string;
}, config: IConfigOption, targetDate: Date | string): number;
