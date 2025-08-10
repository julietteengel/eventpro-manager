/**
 * Interface padrão para retorno de cálculos de preço
 */
export interface PriceAdjustmentResult {
    basePrice: number;
    adjustedPrice: number;
    adjustmentValue: number;
    adjustmentPercent: number;
    multiplier: number;
    wasAdjusted: boolean;
    adjustmentType: 'increase' | 'decrease' | 'none';
}
