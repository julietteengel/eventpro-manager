/**
 * Interface padrão para retorno de cálculos de preço
 */
export interface PriceAdjustmentResult {
  basePrice: number;          // Preço base original
  adjustedPrice: number;      // Preço após ajuste
  adjustmentValue: number;    // Valor do ajuste (positivo = aumento, negativo = desconto)
  adjustmentPercent: number;  // Percentual do ajuste
  multiplier: number;         // Multiplicador aplicado
  wasAdjusted: boolean;       // Se houve algum ajuste
  adjustmentType: 'increase' | 'decrease' | 'none'; // Tipo do ajuste
}
