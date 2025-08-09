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

export interface IPeakHoursConfig {
  type: "increase" | "decrease";
  value: number;
  type_unit: "%" | "unit";
  peak_days: string[]; // ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"]
  peak_hours: {
    start: string; // "08:00"
    end: string;   // "18:00"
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

export interface ProductDocument extends IProduct, Document {
  createdAt: Date;
  updatedAt: Date;
}
