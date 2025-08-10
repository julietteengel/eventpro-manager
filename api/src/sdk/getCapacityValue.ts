import { IConfigOption } from '../interfaces/IProduct.js';
import { applyAdjustment } from './utils.js';

export interface ICapacityBreakpoint {
  capacityLevel: number; // ex: 0.2, 0.5, 0.8 (percentual da capacidade)
  multiplicator: number; // multiplicador para o preço base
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
export function getCapacityMultiplicator(
  config: IConfigOption,
  breakpoints: ICapacityBreakpoint[],
  totalCapacity: number,
  usedCapacity: number,
  basePrice: number
): number {
  // Calcula o nível atual de ocupação (0 a 1)
  const currentCapacityLevel = totalCapacity > 0 ? usedCapacity / totalCapacity : 0;
  // Ordena breakpoints por capacityLevel
  const sorted = breakpoints.sort((a, b) => a.capacityLevel - b.capacityLevel);
  let multiplicator = 1;

  // Encontra o breakpoint mais próximo abaixo ou igual ao nível atual
  for (let i = sorted.length - 1; i >= 0; i--) {
    if (currentCapacityLevel >= sorted[i].capacityLevel) {
      multiplicator = sorted[i].multiplicator;
      break;
    }
  }

  // Aplica ajuste final ao preço base
  return applyAdjustment(basePrice, config.type, multiplicator, config.type_unit);
}