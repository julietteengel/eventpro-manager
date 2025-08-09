import mongoose, { Document } from 'mongoose';
export interface IConfigOption {
    type: "increase" | "decrease";
    value: number;
    type_unit: "%" | "unit";
}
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
export declare const UserConfiguration: mongoose.Model<UserConfigurationDocument, {}, {}, {}, mongoose.Document<unknown, {}, UserConfigurationDocument, {}, {}> & UserConfigurationDocument & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
