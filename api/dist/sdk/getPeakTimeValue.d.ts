import { IPeakHoursConfig } from '../interfaces/IProduct.js';
/**
 * Retorna o multiplicador de preço para horários de pico.
 * @param config - Configuração de horários de pico (IPeakHoursConfig)
 * @param date - Data/hora da reserva (Date)
 * @returns multiplicador para aplicar ao preço base
 */
export declare function getPeakTimeMultiplicator(config: IPeakHoursConfig, date: Date, basePrice: number): number;
