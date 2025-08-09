import { ProcessedForecastData } from '../../interfaces/IWeather.js';
import { WeatherResolverArgs } from '../types/resolverTypes.js';
export declare const weatherQueries: {
    forecast: (_: any, { input }: WeatherResolverArgs) => Promise<ProcessedForecastData>;
    forecastByCity: (_: any, { city, units }: WeatherResolverArgs) => Promise<ProcessedForecastData>;
    forecastByCoordinates: (_: any, { lat, lon, units }: WeatherResolverArgs) => Promise<ProcessedForecastData>;
};
