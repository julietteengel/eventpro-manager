export const userExpressions = `
export const getUserConfigurationsData = (createdUsers: any[], createdProducts: any[]) => [
  {
    user_id: createdUsers[0]._id.toString(),
    product_id: createdProducts[0]._id.toString(),
    is_weather_enabled: {
      type: 'increase',
      value: 10,
      type_unit: '%'
    },
    is_demand_enabled: {
      type: 'increase',
      value: 15,
      type_unit: '%'
    },
    is_holidays_enabled: {
      type: 'increase',
      value: 25,
      type_unit: '%'
    },
    is_gender_enabled: {
      type: 'decrease',
      value: 5,
      type_unit: '%'
    },
    is_time_enabled: {
      enabled: true,
      peak_hours_config: {
        type: 'increase',
        value: 20,
        type_unit: '%',
        peak_days: [
          {
            day: 'monday',
            hours: [
              { start: '17:00', end: '20:00' }
            ]
          },
          {
            day: 'wednesday',
            hours: [
              { start: '17:00', end: '20:00' }
            ]
          },
          {
            day: 'friday',
            hours: [
              { start: '17:00', end: '20:00' }
            ]
          }
        ],
        peak_hours: {
          start: '17:00',
          end: '20:00'
        }
      }
    },
    is_season_enabled: {
      type: 'increase',
      value: 15,
      type_unit: '%',
      seasons: ['summer', 'winter']
    }
  },
  {
    user_id: createdUsers[1]._id.toString(),
    product_id: createdProducts[1]._id.toString(),
    is_weather_enabled: {
      type: 'increase',
      value: 20,
      type_unit: '%'
    },
    is_demand_enabled: {
      type: 'increase',
      value: 10,
      type_unit: '%'
    },
    is_holidays_enabled: {
      type: 'increase',
      value: 30,
      type_unit: '%'
    },
    is_gender_enabled: {
      type: 'increase',
      value: 0,
      type_unit: '%'
    },
    is_time_enabled: {
      enabled: true,
      peak_hours_config: {
        type: 'increase',
        value: 35,
        type_unit: '%',
        peak_days: [
          {
            day: 'saturday',
            hours: [
              { start: '10:00', end: '14:00' }
            ]
          },
          {
            day: 'sunday',
            hours: [
              { start: '10:00', end: '14:00' }
            ]
          }
        ],
        peak_hours: {
          start: '10:00',
          end: '14:00'
        }
      }
    },
    is_season_enabled: {
      type: 'increase',
      value: 25,
      type_unit: '%',
      seasons: ['summer']
    }
  },
  {
    user_id: createdUsers[2]._id.toString(),
    product_id: createdProducts[2]._id.toString(),
    is_weather_enabled: {
      type: 'decrease',
      value: 5,
      type_unit: '%'
    },
    is_demand_enabled: {
      type: 'increase',
      value: 25,
      type_unit: '%'
    },
    is_holidays_enabled: {
      type: 'increase',
      value: 40,
      type_unit: '%'
    },
    is_gender_enabled: {
      type: 'decrease',
      value: 10,
      type_unit: '%'
    },
    is_time_enabled: {
      enabled: false,
      peak_hours_config: {
        type: 'increase',
        value: 0,
        type_unit: '%',
        peak_days: [],
        peak_hours: {
          start: '09:00',
          end: '17:00'
        }
      }
    },
    is_season_enabled: {
      type: 'decrease',
      value: 10,
      type_unit: '%',
      seasons: ['winter']
    }
  }
];
`

export const responseIA = `
export interface DynamicPriceParams {
  product: IProduct;
  reservationDate?: Date;
  currentDate?: Date;
  weatherData?: {
    today: ProcessedForecastItem;
    yesterday: ProcessedForecastItem;
  };
  // Parâmetros para demanda
  ticketsSold?: number;
  totalCapacity?: number;
  salesExpectationBreakpoints?: ISalesExpectationBreakpoint[];
  // Localização para feriados
  location?: {
    country?: string;
    state?: string;
    city?: string;
  };
  userGender?: 'male' | 'female' | 'other';
}

export interface PriceCalculationResult {
  originalPrice: number;
  finalPrice: number;
  totalAdjustmentValue: number;
  totalAdjustmentPercent: number;
  appliedMultipliers: {
    weather?: number;
    demand?: number;
    holidays?: number;
    season?: number;
    peakHours?: number;
    timeConfig?: number;
    gender?: number;
  };
  adjustmentDetails: {
    weather?: PriceAdjustmentResult;
    demand?: PriceAdjustmentResult;
    holidays?: PriceAdjustmentResult;
    season?: PriceAdjustmentResult;
    peakHours?: PriceAdjustmentResult;
    timeConfig?: PriceAdjustmentResult;
    gender?: PriceAdjustmentResult;
  };
  breakdown: {
    base: number;
    afterWeather?: number;
    afterDemand?: number;
    afterHolidays?: number;
    afterSeason?: number;
    afterPeakHours?: number;
    afterTimeConfig?: number;
    afterGender?: number;
  };
}
  export interface PriceAdjustmentResult {
  basePrice: number;          // Preço base original
  adjustedPrice: number;      // Preço após ajuste
  adjustmentValue: number;    // Valor do ajuste (positivo = aumento, negativo = desconto)
  adjustmentPercent: number;  // Percentual do ajuste
  multiplier: number;         // Multiplicador aplicado
  wasAdjusted: boolean;       // Se houve algum ajuste
  adjustmentType: 'increase' | 'decrease' | 'none'; // Tipo do ajuste
}
export interface ISalesExpectationBreakpoint {
  untilDate: Date | string; // Data limite para expectativa
  expectedPercent: number;  // Percentual esperado de vendas (0-100)
  action: IConfigOption;    // Ação a ser tomada se não atingir a expectativa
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
export interface IProduct {
  name: string;
  description: string;
  base_price: number;
  current_price: number;
  stock: number;
  price_options: IPriceOptions;
  price_setting: IPriceSetting;
}
  export interface IPriceOptions {
  increase_amount: number;
  increase_type: "%" | "UNIT";
}

export interface IConfigOption {
  type: "increase" | "decrease";
  value: number;
  type_unit: "%" | "unit";
}

`