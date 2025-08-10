import { weatherService } from '../../services/weatherService.js';
export const weatherQueries = {
    // Get weather forecast with input object
    getCurrentWeather: async (_, { input }) => {
        try {
            if (!input) {
                throw new Error('Weather input is required');
            }
            return await weatherService.getCurrentWeather(input);
        }
        catch (error) {
            throw new Error(`Error fetching current weather: ${error.message}`);
        }
    },
    forecast: async (_, { input }) => {
        try {
            if (!input) {
                throw new Error('Weather input is required');
            }
            return await weatherService.getForecast(input);
        }
        catch (error) {
            throw new Error(`Error fetching weather forecast: ${error.message}`);
        }
    },
    // Get weather forecast by city name
    forecastByCity: async (_, { city, units = 'metric' }) => {
        try {
            if (!city) {
                throw new Error('City name is required');
            }
            return await weatherService.getForecast({ city, units: units });
        }
        catch (error) {
            throw new Error(`Error fetching weather forecast by city: ${error.message}`);
        }
    },
    // Get weather forecast by coordinates
    forecastByCoordinates: async (_, { lat, lon, units = 'metric' }) => {
        try {
            if (lat === undefined || lon === undefined) {
                throw new Error('Latitude and longitude are required');
            }
            return await weatherService.getForecast({ lat, lon, units: units });
        }
        catch (error) {
            throw new Error(`Error fetching weather forecast by coordinates: ${error.message}`);
        }
    }
};
//# sourceMappingURL=weatherQueries.js.map