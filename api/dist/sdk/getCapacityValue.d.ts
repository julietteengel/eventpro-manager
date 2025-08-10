import { IConfigOption } from '../interfaces/IProduct.js';
export interface ICapacityBreakpoint {
    capacityLevel: number;
    multiplicator: number;
}
/**
 * Calcula o multiplicador de preço baseado em breakpoints de capacidade (lotes).
 * @param config - Configuração de ajuste (IConfigOption)
 * @param breakpoints - Array de breakpoints [{capacityLevel, multiplicator}]
 * @param totalCapacity - Capacidade total do produto/evento
 * @param usedCapacity - Capacidade já utilizada (ex: ingressos vendidos)
 * @param basePrice - Preço base do produto/evento
 * @returns preço ajustado conforme lote/capacidade
 */
export declare function getCapacityMultiplicator(config: IConfigOption, breakpoints: ICapacityBreakpoint[], totalCapacity: number, usedCapacity: number, basePrice: number): number;
