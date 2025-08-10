// Interfaces comuns para o SDK de pricing

export interface IBaseMultiplicator {
  multiplicator: number;
}

export interface IDemandBreakpoint extends IBaseMultiplicator {
  demandLevel: number; // ex: 0.2, 0.5, 0.8
}

export interface IHolidayBreakpoint extends IBaseMultiplicator {
  dateType: 'holiday' | 'weekend' | 'regular';
}

export interface IWeatherBreakpoint extends IBaseMultiplicator {
  weatherCondition: string; // ex: 'sunny', 'rainy', 'cloudy'
  temperatureRange?: {
    min?: number;
    max?: number;
  };
}

export interface ITimeBreakpoint extends IBaseMultiplicator {
  timeRange: {
    start: string; // ex: '18:00'
    end: string;   // ex: '22:00'
  };
  dayType?: 'weekday' | 'weekend' | 'holiday';
}

// Configurações específicas
export interface IHolidayConfig {
  // Configurações da biblioteca date-holidays
  country?: string;           // ex: 'BR', 'US', 'DE'
  region?: string;            // ex: 'SP', 'RJ' para estados brasileiros
  language?: string;          // ex: 'pt', 'en', 'es'

  // Feriados adicionais customizados
  specificHolidays?: string[];     // ['2024-12-25', '2025-01-01']
  recurringHolidays?: string[];    // ['12-25', '01-01']

  // Exclusões (feriados que não devem ser considerados)
  excludeHolidays?: string[];      // ['05-01'] para excluir Dia do Trabalhador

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

// Tipos de retorno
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

// Enums úteis
export enum DateType {
  HOLIDAY = 'holiday',
  WEEKEND = 'weekend',
  REGULAR = 'regular'
}

export enum WeatherCondition {
  SUNNY = 'sunny',
  RAINY = 'rainy',
  CLOUDY = 'cloudy',
  STORMY = 'stormy',
  SNOWY = 'snowy',
  FOGGY = 'foggy'
}

export enum DayType {
  WEEKDAY = 'weekday',
  WEEKEND = 'weekend',
  HOLIDAY = 'holiday'
}
