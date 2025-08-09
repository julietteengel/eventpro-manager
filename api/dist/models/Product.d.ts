import mongoose, { Document } from 'mongoose';
export interface IPriceOptions {
    increase_amount: number;
    increase_type: "%" | "UNIT";
}
export interface IConfigOption {
    type: "increase" | "decrease";
    value: number;
    type_unit: "%" | "unit";
}
export interface IPriceSetting {
    is_weather_enabled: IConfigOption;
    is_demand_enabled: IConfigOption;
    is_holidays_enabled: IConfigOption;
    is_gender_enabled: IConfigOption;
}
export interface IProduct {
    name: string;
    description: string;
    base_price: number;
    current_price: number;
    price_options: IPriceOptions;
    price_setting: IPriceSetting;
}
export interface ProductDocument extends IProduct, Document {
    createdAt: Date;
    updatedAt: Date;
}
export declare const Product: mongoose.Model<ProductDocument, {}, {}, {}, mongoose.Document<unknown, {}, ProductDocument, {}, {}> & ProductDocument & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
