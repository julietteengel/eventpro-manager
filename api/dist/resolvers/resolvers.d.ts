export declare const resolvers: {
    Query: {
        forecast: (_: any, { input }: import("./types/resolverTypes.js").WeatherResolverArgs) => Promise<import("../interfaces/IWeather.js").ProcessedForecastData>;
        forecastByCity: (_: any, { city, units }: import("./types/resolverTypes.js").WeatherResolverArgs) => Promise<import("../interfaces/IWeather.js").ProcessedForecastData>;
        forecastByCoordinates: (_: any, { lat, lon, units }: import("./types/resolverTypes.js").WeatherResolverArgs) => Promise<import("../interfaces/IWeather.js").ProcessedForecastData>;
        userConfigurations: () => Promise<import("../interfaces/IUserConfiguration.js").UserConfigurationDocument[]>;
        userConfiguration: (_: any, { id }: import("./types/resolverTypes.js").UserConfigurationResolverArgs) => Promise<import("../interfaces/IUserConfiguration.js").UserConfigurationDocument | null>;
        userConfigurationByUserId: (_: any, { user_id }: import("./types/resolverTypes.js").UserConfigurationResolverArgs) => Promise<import("../interfaces/IUserConfiguration.js").UserConfigurationDocument | null>;
        products: () => Promise<import("../interfaces/IProduct.js").ProductDocument[]>;
        product: (_: any, { id }: import("./types/resolverTypes.js").ProductResolverArgs) => Promise<import("../interfaces/IProduct.js").ProductDocument | null>;
        users: () => Promise<import("../interfaces/IUser.js").UserDocument[]>;
        user: (_: any, { id }: import("./types/resolverTypes.js").UserResolverArgs) => Promise<import("../interfaces/IUser.js").UserDocument | null>;
    };
    Mutation: {
        createUserConfiguration: (_: any, { input }: import("./types/resolverTypes.js").UserConfigurationResolverArgs) => Promise<import("../interfaces/IUserConfiguration.js").UserConfigurationDocument>;
        updateUserConfiguration: (_: any, { id, input }: import("./types/resolverTypes.js").UserConfigurationResolverArgs) => Promise<import("../interfaces/IUserConfiguration.js").UserConfigurationDocument | null>;
        deleteUserConfiguration: (_: any, { id }: import("./types/resolverTypes.js").UserConfigurationResolverArgs) => Promise<boolean>;
        createProduct: (_: any, { input }: import("./types/resolverTypes.js").ProductResolverArgs) => Promise<import("../interfaces/IProduct.js").ProductDocument>;
        updateProduct: (_: any, { id, input }: import("./types/resolverTypes.js").ProductResolverArgs) => Promise<import("../interfaces/IProduct.js").ProductDocument | null>;
        deleteProduct: (_: any, { id }: import("./types/resolverTypes.js").ProductResolverArgs) => Promise<boolean>;
        createUser: (_: any, { input }: import("./types/resolverTypes.js").UserResolverArgs) => Promise<import("../interfaces/IUser.js").UserDocument>;
        updateUser: (_: any, { id, input }: import("./types/resolverTypes.js").UserResolverArgs) => Promise<import("../interfaces/IUser.js").UserDocument | null>;
        deleteUser: (_: any, { id }: import("./types/resolverTypes.js").UserResolverArgs) => Promise<boolean>;
    };
};
