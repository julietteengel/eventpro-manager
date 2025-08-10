import { IProduct } from '../interfaces/IProduct.js';
import { ProcessedForecastItem } from '../interfaces/IWeather.js';
import { ISalesExpectationBreakpoint } from './getDemandValue.js';
import { PriceAdjustmentResult } from './interfaces/PriceAdjustmentResult.js';
export interface DynamicPriceParams {
    product: IProduct;
    reservationDate?: Date;
    currentDate?: Date;
    weatherData?: {
        today: ProcessedForecastItem;
        yesterday: ProcessedForecastItem;
    };
    ticketsSold?: number;
    totalCapacity?: number;
    salesExpectationBreakpoints?: ISalesExpectationBreakpoint[];
    location?: {
        country?: string;
        state?: string;
        city?: string;
    };
    userGender?: 'male' | 'female' | 'other';
}
export interface PriceCalculationResult {
    originalPrice: number;
    finalPrice: number;
    totalAdjustmentValue: number;
    totalAdjustmentPercent: number;
    appliedMultipliers: {
        weather?: number;
        demand?: number;
        holidays?: number;
        season?: number;
        peakHours?: number;
        timeConfig?: number;
        gender?: number;
    };
    adjustmentDetails: {
        weather?: PriceAdjustmentResult;
        demand?: PriceAdjustmentResult;
        holidays?: PriceAdjustmentResult;
        season?: PriceAdjustmentResult;
        peakHours?: PriceAdjustmentResult;
        timeConfig?: PriceAdjustmentResult;
        gender?: PriceAdjustmentResult;
    };
    breakdown: {
        base: number;
        afterWeather?: number;
        afterDemand?: number;
        afterHolidays?: number;
        afterSeason?: number;
        afterPeakHours?: number;
        afterTimeConfig?: number;
        afterGender?: number;
    };
}
/**
 * Calcula o preço dinâmico de um produto aplicando todos os multiplicadores disponíveis
 * @param params - Parâmetros para cálculo do preço dinâmico
 * @returns Resultado detalhado do cálculo de preço
 */
export declare function calculateDynamicPrice(params: DynamicPriceParams): PriceCalculationResult;
/**
 * Função simplificada para calcular apenas o preço final
 * @param params - Parâmetros para cálculo do preço dinâmico
 * @returns Preço final calculado
 */
export declare function calculateFinalPrice(params: DynamicPriceParams): number;
/**
 * Função para obter apenas os multiplicadores aplicados
 * @param params - Parâmetros para cálculo do preço dinâmico
 * @returns Multiplicadores aplicados
 */
export declare function getAppliedMultipliers(params: DynamicPriceParams): PriceCalculationResult['appliedMultipliers'];
/**
 * Função para validar se um produto tem configurações de preço dinâmico
 * @param product - Produto para validar
 * @returns True se o produto tem pelo menos uma configuração de preço dinâmico ativa
 */
export declare function hasDynamicPricing(product: IProduct): boolean;
