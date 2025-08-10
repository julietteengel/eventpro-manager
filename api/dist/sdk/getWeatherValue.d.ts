import { IConfigOption } from '../interfaces/IProduct.js';
import { ProcessedForecastItem } from '../interfaces/IWeather.js';
import { PriceAdjustmentResult } from './interfaces/PriceAdjustmentResult.js';
export interface WeatherMultiplicatorParams {
    today: ProcessedForecastItem;
    yesterday: ProcessedForecastItem;
    config: IConfigOption;
    basePrice?: number;
}
/**
 * Calcula o ajuste de preço baseado nas condições climáticas de hoje e ontem.
 * @param params - { today, yesterday, config, basePrice }
 * @returns detalhes do ajuste de preço aplicado
 */
export declare function getWeatherAdjustment({ today, yesterday, config, basePrice }: WeatherMultiplicatorParams): PriceAdjustmentResult;
/**
 * Calcula o multiplicador de preço baseado nas condições climáticas de hoje e ontem.
 * @param params - { today, yesterday, config }
 * @returns multiplicador para aplicar ao preço base
 */
export declare function getWeatherMultiplicator({ today, yesterday, config }: WeatherMultiplicatorParams): number;
