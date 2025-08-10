import { IConfigOption } from '../interfaces/IProduct.js';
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
