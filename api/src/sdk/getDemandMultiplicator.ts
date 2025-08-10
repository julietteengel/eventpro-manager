
import { IConfigOption } from '../interfaces/IProduct.js';

export interface IDemandBreakpoint {
  demandLevel: number; // ex: 0.2, 0.5, 0.8
  multiplicator: number; // ex: 1.1, 1.3, 0.9
}

/**
 * Calcula o multiplicador de preço baseado em breakpoints de demanda.
 * @param config - Configuração de demanda (IConfigOption)
 * @param breakpoints - Array de breakpoints [{demandLevel, multiplicator}]
 * @param totalTickets - Quantidade total de ingressos disponíveis
 * @param soldTickets - Quantidade de ingressos vendidos
 * @returns multiplicador para aplicar ao preço base
 */
export function getDemandMultiplicator(
  config: IConfigOption,
  breakpoints: IDemandBreakpoint[],
  totalTickets: number,
  soldTickets: number
): number {
  // Calcula o nível de demanda atual (0 a 1)
  const currentDemandLevel = totalTickets > 0 ? soldTickets / totalTickets : 0;

  // Ordena breakpoints por demandLevel
  const sorted = breakpoints.sort((a, b) => a.demandLevel - b.demandLevel);
  let multiplicator = 1;

  // Encontra o breakpoint mais próximo abaixo ou igual ao nível atual
  for (let i = sorted.length - 1; i >= 0; i--) {
    if (currentDemandLevel >= sorted[i].demandLevel) {
      multiplicator = sorted[i].multiplicator;
      break;
    }
  }

  // Se type_unit for '%', retorna multiplicador direto
  if (config.type_unit === '%') {
    return multiplicator;
  }
  // Se type_unit for 'unit', retorna multiplicador direto
  if (config.type_unit === 'unit') {
    return multiplicator;
  }
  // Default: sem ajuste
  return 1;
}