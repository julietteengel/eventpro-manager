import axios from 'axios';
import dotenv from 'dotenv';
dotenv.config();
export class WeatherService {
    constructor() {
        this.currentWeatherUrl = 'https://api.openweathermap.org/data/2.5/weather';
        this.forecastUrl = 'https://api.openweathermap.org/data/2.5/forecast';
        this.apiKey = process.env.OPENWEATHER_API_KEY || '';
        if (!this.apiKey) {
            throw new Error('OpenWeather API key is required. Please set OPENWEATHER_API_KEY environment variable.');
        }
    }
    async getCurrentWeather(args) {
        try {
            let url = `${this.currentWeatherUrl}?appid=${this.apiKey}`;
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
            rain_1h: data.rain?.['1h'],
            rain_3h: data.rain?.['3h'],
            snow_1h: data.snow?.['1h'],
            snow_3h: data.snow?.['3h'],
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
    // Forecast methods
    async getForecast(args) {
        try {
            let url = `${this.forecastUrl}?appid=${this.apiKey}`;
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
            return this.processForecastData(response.data, units);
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
                        throw new Error(`Forecast API error: ${error.response.data?.message || error.message}`);
                }
            }
            throw new Error(`Failed to fetch forecast data: ${error.message}`);
        }
    }
    processForecastData(data, units) {
        const forecasts = data.list.map(item => ({
            datetime: item.dt_txt,
            timestamp: item.dt,
            temperature: Math.round(item.main.temp * 10) / 10,
            feels_like: Math.round(item.main.feels_like * 10) / 10,
            humidity: item.main.humidity,
            pressure: item.main.pressure,
            description: item.weather[0].description,
            main: item.weather[0].main,
            wind_speed: item.wind.speed,
            wind_direction: item.wind.deg,
            clouds: item.clouds.all,
            visibility: item.visibility,
            rain_1h: item.rain?.['1h'],
            rain_3h: item.rain?.['3h'],
            snow_1h: item.snow?.['1h'],
            snow_3h: item.snow?.['3h'],
            precipitation_probability: Math.round(item.pop * 100) / 100
        }));
        return {
            city: data.city.name,
            country: data.city.country,
            coordinates: data.city.coord,
            forecasts,
            units
        };
    }
    async getForecastByCity(city, units = 'metric') {
        return this.getForecast({ city, units });
    }
    async getForecastByCoordinates(lat, lon, units = 'metric') {
        return this.getForecast({ lat, lon, units });
    }
}
// Export singleton instance
export const weatherService = new WeatherService();
//# sourceMappingURL=weatherService.js.map