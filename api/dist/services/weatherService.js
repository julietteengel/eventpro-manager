import axios from 'axios';
import dotenv from 'dotenv';
dotenv.config();
export class WeatherService {
    constructor() {
        this.baseUrl = 'https://api.openweathermap.org/data/2.5/weather';
        this.apiKey = process.env.OPENWEATHER_API_KEY || '';
        if (!this.apiKey) {
            throw new Error('OpenWeather API key is required. Please set OPENWEATHER_API_KEY environment variable.');
        }
    }
    async getCurrentWeather(args) {
        try {
            let url = `${this.baseUrl}?appid=${this.apiKey}`;
            // Add location parameters
            if (args.city) {
                url += `&q=${encodeURIComponent(args.city)}`;
            }
            else if (args.lat !== undefined && args.lon !== undefined) {
                url += `&lat=${args.lat}&lon=${args.lon}`;
            }
            else {
                throw new Error('Either city name or coordinates (lat, lon) must be provided');
            }
            // Add units parameter (default to metric)
            const units = args.units || 'metric';
            url += `&units=${units}`;
            const response = await axios.get(url);
            return this.processWeatherData(response.data, units);
        }
        catch (error) {
            if (error.response) {
                switch (error.response.status) {
                    case 404:
                        throw new Error('City not found');
                    case 401:
                        throw new Error('Invalid API key');
                    case 429:
                        throw new Error('API rate limit exceeded');
                    default:
                        throw new Error(`Weather API error: ${error.response.data?.message || error.message}`);
                }
            }
            throw new Error(`Failed to fetch weather data: ${error.message}`);
        }
    }
    processWeatherData(data, units) {
        return {
            city: data.name,
            country: data.sys.country,
            temperature: Math.round(data.main.temp * 10) / 10,
            feels_like: Math.round(data.main.feels_like * 10) / 10,
            humidity: data.main.humidity,
            pressure: data.main.pressure,
            description: data.weather[0].description,
            main: data.weather[0].main,
            wind_speed: data.wind.speed,
            wind_direction: data.wind.deg,
            clouds: data.clouds.all,
            visibility: data.visibility,
            sunrise: data.sys.sunrise,
            sunset: data.sys.sunset,
            timestamp: data.dt,
            coordinates: data.coord,
            units: units
        };
    }
    async getWeatherByCity(city, units = 'metric') {
        return this.getCurrentWeather({ city, units });
    }
    async getWeatherByCoordinates(lat, lon, units = 'metric') {
        return this.getCurrentWeather({ lat, lon, units });
    }
    getTemperatureUnit(units) {
        switch (units) {
            case 'metric':
                return '°C';
            case 'imperial':
                return '°F';
            case 'kelvin':
                return 'K';
            default:
                return '°C';
        }
    }
    getWindSpeedUnit(units) {
        switch (units) {
            case 'metric':
                return 'm/s';
            case 'imperial':
                return 'mph';
            default:
                return 'm/s';
        }
    }
}
// Export singleton instance
export const weatherService = new WeatherService();
//# sourceMappingURL=weatherService.js.map