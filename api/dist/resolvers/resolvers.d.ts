import { UserDocument } from '../interfaces/IUser.js';
import { ProductDocument } from '../interfaces/IProduct.js';
import { UserConfigurationDocument } from '../interfaces/IUserConfiguration.js';
import { ProcessedWeatherData, WeatherQueryArgs } from '../interfaces/IWeather.js';
import { CreateUserInput, UpdateUserInput, CreateProductInput, UpdateProductInput, CreateUserConfigurationInput, UpdateUserConfigurationInput } from '../types/index.js';
interface UserResolverArgs {
    id?: string;
    input?: CreateUserInput | UpdateUserInput;
}
interface ProductResolverArgs {
    id?: string;
    input?: CreateProductInput | UpdateProductInput;
}
interface UserConfigurationResolverArgs {
    id?: string;
    user_id?: string;
    product_id?: string;
    input?: CreateUserConfigurationInput | UpdateUserConfigurationInput;
}
interface WeatherResolverArgs {
    input?: WeatherQueryArgs;
    city?: string;
    lat?: number;
    lon?: number;
    units?: string;
}
export declare const resolvers: {
    Query: {
        users: () => Promise<UserDocument[]>;
        user: (parent: any, args: UserResolverArgs) => Promise<UserDocument | null>;
        products: () => Promise<ProductDocument[]>;
        product: (parent: any, args: ProductResolverArgs) => Promise<ProductDocument | null>;
        userConfigurations: () => Promise<UserConfigurationDocument[]>;
        userConfiguration: (parent: any, args: UserConfigurationResolverArgs) => Promise<UserConfigurationDocument | null>;
        userConfigurationByUserId: (parent: any, args: UserConfigurationResolverArgs) => Promise<UserConfigurationDocument | null>;
        weather: (parent: any, args: WeatherResolverArgs) => Promise<ProcessedWeatherData>;
        weatherByCity: (parent: any, args: WeatherResolverArgs) => Promise<ProcessedWeatherData>;
        weatherByCoordinates: (parent: any, args: WeatherResolverArgs) => Promise<ProcessedWeatherData>;
    };
    Mutation: {
        createUser: (parent: any, args: {
            input: CreateUserInput;
        }) => Promise<UserDocument>;
        updateUser: (parent: any, args: {
            id: string;
            input: UpdateUserInput;
        }) => Promise<UserDocument | null>;
        deleteUser: (parent: any, args: {
            id: string;
        }) => Promise<boolean>;
        createProduct: (parent: any, args: {
            input: CreateProductInput;
        }) => Promise<ProductDocument>;
        updateProduct: (parent: any, args: {
            id: string;
            input: UpdateProductInput;
        }) => Promise<ProductDocument | null>;
        deleteProduct: (parent: any, args: {
            id: string;
        }) => Promise<boolean>;
        createUserConfiguration: (parent: any, args: {
            input: CreateUserConfigurationInput;
        }) => Promise<UserConfigurationDocument>;
        updateUserConfiguration: (parent: any, args: {
            id: string;
            input: UpdateUserConfigurationInput;
        }) => Promise<UserConfigurationDocument | null>;
        deleteUserConfiguration: (parent: any, args: {
            id: string;
        }) => Promise<boolean>;
    };
};
export {};
