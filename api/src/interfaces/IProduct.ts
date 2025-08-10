import { Document } from 'mongoose';

export interface IPriceOptions {
  increase_amount: number;
  increase_type: "%" | "UNIT";
}

export interface IConfigOption {
  type: "increase" | "decrease";
  value: number;
  type_unit: "%" | "unit";
}

export interface ISeasonConfig {
  type: "increase" | "decrease";
  value: number;
  type_unit: "%" | "unit";
  seasons: Array<"spring" | "summer" | "autumn" | "winter">;
}

export interface IPeakHoursConfig {
  type: "increase" | "decrease";
  value: number;
  type_unit: "%" | "unit";
  peak_days: Array<{
    day: string
    hours: Array<{
      start: string; // "HH:mm"
      end: string;   // "HH:mm"
    }>;
  }>;
  peak_hours: {
    start: string; // "HH:mm"
    end: string;   // "HH:mm"
  };
}

export interface IPriceSetting {
  weather: IConfigOption;
  demand: IConfigOption;
  holidays: IConfigOption;
  gender: IConfigOption;
  is_peak_hours_enabled: boolean;
  peak_hours: IPeakHoursConfig;
  is_time_enabled: boolean;
  time_config: IPeakHoursConfig;
  is_season_enabled: boolean;
  season_config: ISeasonConfig;
}

export interface IProduct {
  name: string;
  description: string;
  image?: string;
  base_price: number;
  current_price: number;
  max_price?: number;
  min_price?: number;
  product_event_date?: Date;
  stock: number;
  price_options: IPriceOptions;
  price_setting: IPriceSetting;
}

export interface ProductDocument extends IProduct, Document {
  createdAt: Date;
  updatedAt: Date;
}
