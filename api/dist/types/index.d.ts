export interface User {
    id: string;
    name: string;
    email: string;
    age: number;
    Posts: Post[];
}
export interface Post {
    id: string;
    title: string;
    content: string;
}
export interface CreateUserInput {
    name: string;
    email: string;
    age?: number;
}
export interface UpdateUserInput {
    name?: string;
    email?: string;
    age?: number;
}
export interface PriceOptions {
    increase_amount: number;
    increase_type: "%" | "UNIT";
}
export interface ConfigOption {
    type: "increase" | "decrease";
    value: number;
    type_unit: "%" | "unit";
}
export interface PriceSetting {
    is_weather_enabled: ConfigOption;
    is_demand_enabled: ConfigOption;
    is_holidays_enabled: ConfigOption;
    is_gender_enabled: ConfigOption;
}
export interface Product {
    id: string;
    name: string;
    description: string;
    base_price: number;
    current_price: number;
    price_options: PriceOptions;
    price_setting: PriceSetting;
}
export interface CreateProductInput {
    name: string;
    description: string;
    base_price: number;
    current_price?: number;
    price_options?: PriceOptions;
    price_setting?: PriceSetting;
}
export interface UpdateProductInput {
    name?: string;
    description?: string;
    base_price?: number;
    current_price?: number;
    price_options?: PriceOptions;
    price_setting?: PriceSetting;
}
export interface UserConfiguration {
    id: string;
    user_id: string;
    is_weather_enabled: ConfigOption;
    is_demand_enabled: ConfigOption;
    is_holidays_enabled: ConfigOption;
    is_gender_enabled: ConfigOption;
}
export interface CreateUserConfigurationInput {
    user_id: string;
    is_weather_enabled?: ConfigOption;
    is_demand_enabled?: ConfigOption;
    is_holidays_enabled?: ConfigOption;
    is_gender_enabled?: ConfigOption;
}
export interface UpdateUserConfigurationInput {
    is_weather_enabled?: ConfigOption;
    is_demand_enabled?: ConfigOption;
    is_holidays_enabled?: ConfigOption;
    is_gender_enabled?: ConfigOption;
}
export interface GraphQLContext {
    token?: string;
}
