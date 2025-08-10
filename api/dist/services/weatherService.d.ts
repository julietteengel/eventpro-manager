import { ProcessedWeatherData, WeatherQueryArgs, ProcessedForecastData } from '../interfaces/IWeather.js';
export declare class WeatherService {
    private readonly apiKey;
    private readonly currentWeatherUrl;
    private readonly forecastUrl;
    constructor();
    getCurrentWeather(args: WeatherQueryArgs): Promise<ProcessedWeatherData>;
    private processWeatherData;
    getWeatherByCity(city: string, units?: 'metric' | 'imperial' | 'kelvin'): Promise<ProcessedWeatherData>;
    getWeatherByCoordinates(lat: number, lon: number, units?: 'metric' | 'imperial' | 'kelvin'): Promise<ProcessedWeatherData>;
    getTemperatureUnit(units: string): string;
    getWindSpeedUnit(units: string): string;
    getForecast(args: WeatherQueryArgs): Promise<ProcessedForecastData>;
    private processForecastData;
    getForecastByCity(city: string, units?: 'metric' | 'imperial' | 'kelvin'): Promise<ProcessedForecastData>;
    getForecastByCoordinates(lat: number, lon: number, units?: 'metric' | 'imperial' | 'kelvin'): Promise<ProcessedForecastData>;
}
export declare const weatherService: WeatherService;
