import {
  CreateUserInput,
  UpdateUserInput,
  CreateProductInput,
  UpdateProductInput,
  CreateUserConfigurationInput,
  UpdateUserConfigurationInput
} from '../../types/index.js';
import { WeatherQueryArgs } from '../../interfaces/IWeather.js';

export interface UserResolverArgs {
  id?: string;
  input?: CreateUserInput | UpdateUserInput;
}

export interface ProductResolverArgs {
  id?: string;
  input?: CreateProductInput | UpdateProductInput;
}

export interface UserConfigurationResolverArgs {
  id?: string;
  user_id?: string;
  product_id?: string;
  input?: CreateUserConfigurationInput | UpdateUserConfigurationInput;
}

export interface WeatherResolverArgs {
  input?: WeatherQueryArgs;
  city?: string;
  lat?: number;
  lon?: number;
  units?: string;
}

export interface DynamicPriceResolverArgs {
  input?: DynamicPriceInput;
  productId?: string;
}

export interface DynamicPriceInput {
  productId: string;
  reservationDate?: string;
  currentDate?: string;
  weatherData?: {
    today: DynamicPriceWeatherInput;
    yesterday: DynamicPriceWeatherInput;
  };
  ticketsSold?: number;
  totalCapacity?: number;
  salesExpectationBreakpoints?: DynamicPriceSalesExpectationInput[];
  location?: {
    country?: string;
    state?: string;
    city?: string;
  };
  userGender?: 'male' | 'female' | 'other';
}

export interface DynamicPriceWeatherInput {
  main: string;
  description: string;
  temperature: number;
  feels_like: number;
  wind_speed: number;
  humidity: number;
  datetime: string;
  timestamp: number;
  pressure: number;
  wind_direction: number;
  visibility: number;
  clouds: number;
  precipitation_probability: number;
  rain_1h?: number;
  rain_3h?: number;
  snow_1h?: number;
  snow_3h?: number;
}

export interface DynamicPriceSalesExpectationInput {
  untilDate: string;
  expectedPercent: number;
  action: {
    type: string;
    value: number;
    type_unit: string;
  };
}

export interface WeatherCoordinatesArgs {
  lat?: number;
  lon?: number;
  units?: string;
}

export interface GetProductDynamicPricingArgs {
  productId: string;
  aiPrompt: string;
}
