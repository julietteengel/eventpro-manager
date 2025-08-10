import { weatherService } from '../../services/weatherService.js';
import { ProcessedForecastData } from '../../interfaces/IWeather.js';
import { WeatherResolverArgs } from '../types/resolverTypes.js';

export const weatherQueries = {
  // Get weather forecast with input object
  forecast: async (_: any, { input }: WeatherResolverArgs): Promise<ProcessedForecastData> => {
    try {
      if (!input) {
        throw new Error('Weather input is required');
      }
      return await weatherService.getForecast(input);
    } catch (error: any) {
      throw new Error(`Error fetching weather forecast: ${error.message}`);
    }
  },

  // Get weather forecast by city name
  forecastByCity: async (_: any, { city, units = 'metric' }: WeatherResolverArgs): Promise<ProcessedForecastData> => {
    try {
      if (!city) {
        throw new Error('City name is required');
      }
      return await weatherService.getForecast({ city, units: units as 'metric' | 'imperial' | 'kelvin' });
    } catch (error: any) {
      throw new Error(`Error fetching weather forecast by city: ${error.message}`);
    }
  },

  // Get weather forecast by coordinates
  forecastByCoordinates: async (_: any, { lat, lon, units = 'metric' }: WeatherResolverArgs): Promise<ProcessedForecastData> => {
    try {
      if (lat === undefined || lon === undefined) {
        throw new Error('Latitude and longitude are required');
      }
      return await weatherService.getForecast({ lat, lon, units: units as 'metric' | 'imperial' | 'kelvin' });
    } catch (error: any) {
      throw new Error(`Error fetching weather forecast by coordinates: ${error.message}`);
    }
  }
};
