import { Document } from 'mongoose';
import { IConfigOption, IPeakHoursConfig, ISeasonConfig } from './IProduct.js';
export interface ITimeConfig {
    enabled: boolean;
    peak_hours_config: IPeakHoursConfig;
}
export interface IUserConfiguration {
    user_id: string;
    product_id: string;
    is_weather_enabled: IConfigOption;
    is_demand_enabled: IConfigOption;
    is_holidays_enabled: IConfigOption;
    is_gender_enabled: IConfigOption;
    is_time_enabled: ITimeConfig;
    is_season_enabled: ISeasonConfig;
}
export interface UserConfigurationDocument extends IUserConfiguration, Document {
    createdAt: Date;
    updatedAt: Date;
}
