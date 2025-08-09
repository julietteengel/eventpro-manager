import { ProcessedWeatherData, WeatherQueryArgs } from '../interfaces/IWeather.js';
export declare class WeatherService {
    private readonly apiKey;
    private readonly baseUrl;
    constructor();
    getCurrentWeather(args: WeatherQueryArgs): Promise<ProcessedWeatherData>;
    private processWeatherData;
    getWeatherByCity(city: string, units?: 'metric' | 'imperial' | 'kelvin'): Promise<ProcessedWeatherData>;
    getWeatherByCoordinates(lat: number, lon: number, units?: 'metric' | 'imperial' | 'kelvin'): Promise<ProcessedWeatherData>;
    getTemperatureUnit(units: string): string;
    getWindSpeedUnit(units: string): string;
}
export declare const weatherService: WeatherService;
