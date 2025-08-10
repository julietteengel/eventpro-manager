import { CreateUserInput, UpdateUserInput, CreateProductInput, UpdateProductInput, CreateUserConfigurationInput, UpdateUserConfigurationInput } from '../../types/index.js';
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
export interface GetEventDynamicPricingArgs {
    eventId: string;
    aiPrompt: string;
}
