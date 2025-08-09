export interface WeatherData {
  id: number;
  main: string;
  description: string;
  icon: string;
}

export interface MainWeatherData {
  temp: number;
  feels_like: number;
  temp_min: number;
  temp_max: number;
  pressure: number;
  humidity: number;
  sea_level?: number;
  grnd_level?: number;
}

export interface WindData {
  speed: number;
  deg: number;
  gust?: number;
}

export interface CloudsData {
  all: number;
}

export interface RainData {
  '1h'?: number;  // Rain volume for last 1 hour in mm
  '3h'?: number;  // Rain volume for last 3 hours in mm
}

export interface SnowData {
  '1h'?: number;  // Snow volume for last 1 hour in mm
  '3h'?: number;  // Snow volume for last 3 hours in mm
}

export interface SysData {
  type?: number;
  id?: number;
  country: string;
  sunrise: number;
  sunset: number;
}

export interface CoordinatesData {
  lon: number;
  lat: number;
}

export interface OpenWeatherResponse {
  coord: CoordinatesData;
  weather: WeatherData[];
  base: string;
  main: MainWeatherData;
  visibility: number;
  wind: WindData;
  clouds: CloudsData;
  rain?: RainData;
  snow?: SnowData;
  dt: number;
  sys: SysData;
  timezone: number;
  id: number;
  name: string;
  cod: number;
}

export interface WeatherQueryArgs {
  city?: string;
  lat?: number;
  lon?: number;
  units?: 'metric' | 'imperial' | 'kelvin';
}

export interface ProcessedWeatherData {
  city: string;
  country: string;
  temperature: number;
  feels_like: number;
  humidity: number;
  pressure: number;
  description: string;
  main: string;
  wind_speed: number;
  wind_direction: number;
  clouds: number;
  visibility: number;
  rain_1h?: number;
  rain_3h?: number;
  snow_1h?: number;
  snow_3h?: number;
  sunrise: number;
  sunset: number;
  timestamp: number;
  coordinates: CoordinatesData;
  units: string;
}

// Forecast interfaces
export interface ForecastItem {
  dt: number;
  main: MainWeatherData;
  weather: WeatherData[];
  clouds: CloudsData;
  wind: WindData;
  rain?: RainData;
  snow?: SnowData;
  visibility: number;
  pop: number; // Probability of precipitation (0-1)
  dt_txt: string; // Date and time in text format
}

export interface ForecastResponse {
  cod: string;
  message: number;
  cnt: number; // Number of forecasts returned
  list: ForecastItem[];
  city: {
    id: number;
    name: string;
    coord: CoordinatesData;
    country: string;
    population?: number;
    timezone: number;
    sunrise: number;
    sunset: number;
  };
}

export interface ProcessedForecastItem {
  datetime: string;
  timestamp: number;
  temperature: number;
  feels_like: number;
  humidity: number;
  pressure: number;
  description: string;
  main: string;
  wind_speed: number;
  wind_direction: number;
  clouds: number;
  visibility: number;
  rain_1h?: number;
  rain_3h?: number;
  snow_1h?: number;
  snow_3h?: number;
  precipitation_probability: number;
}

export interface ProcessedForecastData {
  city: string;
  country: string;
  coordinates: CoordinatesData;
  forecasts: ProcessedForecastItem[];
  units: string;
}