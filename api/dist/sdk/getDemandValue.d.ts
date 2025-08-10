import { IConfigOption } from '../interfaces/IProduct.js';
import { IDemandBreakpoint } from './interfaces/index.js';
/**
 * Calcula o multiplicador de preço baseado em breakpoints de demanda.
 * @param config - Configuração de demanda (IConfigOption)
 * @param breakpoints - Array de breakpoints [{demandLevel, multiplicator}]
 * @param totalTickets - Quantidade total de ingressos disponíveis
 * @param soldTickets - Quantidade de ingressos vendidos
 * @returns multiplicador para aplicar ao preço base
 */
export declare function getDemandMultiplicator(config: IConfigOption, breakpoints: IDemandBreakpoint[], totalTickets: number, soldTickets: number, basePrice: number): number;
