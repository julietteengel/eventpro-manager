import { IPeakHoursConfig } from '../interfaces/IProduct.js';
import { PriceAdjustmentResult } from './interfaces/PriceAdjustmentResult.js';
/**
 * Calcula os detalhes do ajuste de preço para horários de pico.
 * @param config - Configuração de horários de pico (IPeakHoursConfig)
 * @param date - Data/hora da reserva (Date)
 * @param basePrice - Preço base para cálculo (padrão 100)
 * @returns detalhes do ajuste de preço aplicado
 */
export declare function getPeakTimeAdjustment(config: IPeakHoursConfig, date: Date, basePrice?: number): PriceAdjustmentResult;
/**
 * Retorna o multiplicador de preço para horários de pico.
 * @param config - Configuração de horários de pico (IPeakHoursConfig)
 * @param date - Data/hora da reserva (Date)
 * @param basePrice - Preço base do produto
 * @returns preço ajustado aplicado
 */
export declare function getPeakTimeMultiplicator(config: IPeakHoursConfig, date: Date, basePrice: number): number;
/**
 * Retorna apenas o multiplicador de horários de pico (sem aplicar ao preço)
 * @param config - Configuração de horários de pico
 * @param date - Data/hora da reserva
 * @returns multiplicador (1.0 = sem alteração)
 */
export declare function getPeakTimeMultiplier(config: IPeakHoursConfig, date: Date): number;
