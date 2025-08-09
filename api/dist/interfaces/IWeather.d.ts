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
    sunrise: number;
    sunset: number;
    timestamp: number;
    coordinates: CoordinatesData;
    units: string;
}
