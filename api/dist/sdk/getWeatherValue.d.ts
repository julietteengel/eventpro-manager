import { IConfigOption } from '../interfaces/IProduct.js';
import { ProcessedForecastItem } from '../interfaces/IWeather.js';
export interface WeatherMultiplicatorParams {
    today: ProcessedForecastItem;
    yesterday: ProcessedForecastItem;
    config: IConfigOption;
}
/**
 * Calcula o multiplicador de preço baseado nas condições climáticas de hoje e ontem.
 * @param params - { today, yesterday, config }
 * @returns multiplicador para aplicar ao preço base
 */
export declare function getWeatherMultiplicator({ today, yesterday, config }: WeatherMultiplicatorParams): number;
