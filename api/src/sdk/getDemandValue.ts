import { IConfigOption } from '../interfaces/IProduct.js';
import { PriceAdjustmentResult } from './interfaces/PriceAdjustmentResult.js';

/**
 * Define um breakpoint de expectativa de venda para ajuste de preço.
 */
export interface ISalesExpectationBreakpoint {
  untilDate: Date | string; // Data limite para expectativa
  expectedPercent: number;  // Percentual esperado de vendas (0-100)
  action: IConfigOption;    // Ação a ser tomada se não atingir a expectativa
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
export function getDemandAdjustment(
  basePrice: number,
  ticketsSold: number,
  totalCapacity: number,
  breakpoints: ISalesExpectationBreakpoint[],
  currentDate: Date | string
): PriceAdjustmentResult {
  const now = typeof currentDate === 'string' ? new Date(currentDate) : currentDate;
  let adjustedPrice = basePrice;
  let wasAdjusted = false;

  for (const bp of breakpoints) {
    const until = typeof bp.untilDate === 'string' ? new Date(bp.untilDate) : bp.untilDate;
    if (now >= until) {
      const percentSold = totalCapacity > 0 ? (ticketsSold / totalCapacity) * 100 : 0;
      if (percentSold < bp.expectedPercent) {
        wasAdjusted = true;
        // Não atingiu expectativa, aplica ajuste
        if (bp.action.type_unit === '%') {
          adjustedPrice = bp.action.type === 'increase'
            ? adjustedPrice * (1 + bp.action.value / 100)
            : adjustedPrice * (1 - bp.action.value / 100);
        } else if (bp.action.type_unit === 'unit') {
          adjustedPrice = bp.action.type === 'increase'
            ? adjustedPrice + bp.action.value
            : Math.max(adjustedPrice - bp.action.value, 0);
        }
      }
    }
  }

  adjustedPrice = Math.max(adjustedPrice, 0);
  const adjustmentValue = adjustedPrice - basePrice;
  const multiplier = basePrice > 0 ? adjustedPrice / basePrice : 1;
  const adjustmentPercent = ((multiplier - 1) * 100);

  return {
    basePrice,
    adjustedPrice,
    adjustmentValue,
    adjustmentPercent: Math.round(adjustmentPercent * 100) / 100,
    multiplier,
    wasAdjusted,
    adjustmentType: multiplier > 1 ? 'increase' : multiplier < 1 ? 'decrease' : 'none'
  };
}

/**
 * Calcula o novo preço baseado na expectativa de vendas até uma data.
 * @param basePrice - Preço base do produto/evento
 * @param ticketsSold - Quantidade de ingressos vendidos
 * @param totalCapacity - Capacidade total de ingressos
 * @param breakpoints - Lista de expectativas de vendas
 * @param currentDate - Data atual (Date ou string)
 * @returns novo preço ajustado
 */
export function getSalesExpectationPrice(
  basePrice: number,
  ticketsSold: number,
  totalCapacity: number,
  breakpoints: ISalesExpectationBreakpoint[],
  currentDate: Date | string
): number {
  return getDemandAdjustment(basePrice, ticketsSold, totalCapacity, breakpoints, currentDate).adjustedPrice;
}