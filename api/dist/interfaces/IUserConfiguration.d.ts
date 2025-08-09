import { Document } from 'mongoose';
import { IConfigOption } from './IProduct.js';
export interface IUserConfiguration {
    user_id: string;
    product_id: string;
    is_weather_enabled: IConfigOption;
    is_demand_enabled: IConfigOption;
    is_holidays_enabled: IConfigOption;
    is_gender_enabled: IConfigOption;
}
export interface UserConfigurationDocument extends IUserConfiguration, Document {
    createdAt: Date;
    updatedAt: Date;
}
