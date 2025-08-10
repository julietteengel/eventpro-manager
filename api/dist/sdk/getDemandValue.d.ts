import { IConfigOption } from '../interfaces/IProduct.js';
import { PriceAdjustmentResult } from './interfaces/PriceAdjustmentResult.js';
/**
 * Define um breakpoint de expectativa de venda para ajuste de preço.
 */
export interface ISalesExpectationBreakpoint {
    untilDate: Date | string;
    expectedPercent: number;
    action: IConfigOption;
}
/**
 * Calcula os detalhes do ajuste de preço baseado na expectativa de vendas.
 * @param basePrice - Preço base do produto/evento
 * @param ticketsSold - Quantidade de ingressos vendidos
 * @param totalCapacity - Capacidade total de ingressos
 * @param breakpoints - Lista de expectativas de vendas
 * @param currentDate - Data atual (Date ou string)
 * @returns detalhes do ajuste de preço aplicado
 */
export declare function getDemandAdjustment(basePrice: number, ticketsSold: number, totalCapacity: number, breakpoints: ISalesExpectationBreakpoint[], currentDate: Date | string): PriceAdjustmentResult;
/**
 * Calcula o novo preço baseado na expectativa de vendas até uma data.
 * @param basePrice - Preço base do produto/evento
 * @param ticketsSold - Quantidade de ingressos vendidos
 * @param totalCapacity - Capacidade total de ingressos
 * @param breakpoints - Lista de expectativas de vendas
 * @param currentDate - Data atual (Date ou string)
 * @returns novo preço ajustado
 */
export declare function getSalesExpectationPrice(basePrice: number, ticketsSold: number, totalCapacity: number, breakpoints: ISalesExpectationBreakpoint[], currentDate: Date | string): number;
