export interface IBaseMultiplicator {
    multiplicator: number;
}
export interface IDemandBreakpoint extends IBaseMultiplicator {
    demandLevel: number;
}
export interface IHolidayBreakpoint extends IBaseMultiplicator {
    dateType: 'holiday' | 'weekend' | 'regular';
}
export interface IWeatherBreakpoint extends IBaseMultiplicator {
    weatherCondition: string;
    temperatureRange?: {
        min?: number;
        max?: number;
    };
}
export interface ITimeBreakpoint extends IBaseMultiplicator {
    timeRange: {
        start: string;
        end: string;
    };
    dayType?: 'weekday' | 'weekend' | 'holiday';
}
export interface IHolidayConfig {
    country?: string;
    region?: string;
    language?: string;
    specificHolidays?: string[];
    recurringHolidays?: string[];
    excludeHolidays?: string[];
    breakpoints: IHolidayBreakpoint[];
    considerWeekends?: boolean;
    considerHolidays?: boolean;
}
export interface IWeatherConfig {
    breakpoints: IWeatherBreakpoint[];
    defaultCondition?: string;
    temperatureUnit?: 'celsius' | 'fahrenheit';
}
export interface ITimeConfig {
    breakpoints: ITimeBreakpoint[];
    timezone?: string;
    defaultMultiplicator?: number;
}
export interface IPricingResult {
    basePrice: number;
    finalPrice: number;
    multiplicators: {
        demand?: number;
        holiday?: number;
        weather?: number;
        time?: number;
        total: number;
    };
    appliedFactors: string[];
}
export declare enum DateType {
    HOLIDAY = "holiday",
    WEEKEND = "weekend",
    REGULAR = "regular"
}
export declare enum WeatherCondition {
    SUNNY = "sunny",
    RAINY = "rainy",
    CLOUDY = "cloudy",
    STORMY = "stormy",
    SNOWY = "snowy",
    FOGGY = "foggy"
}
export declare enum DayType {
    WEEKDAY = "weekday",
    WEEKEND = "weekend",
    HOLIDAY = "holiday"
}
