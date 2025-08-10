export declare const seedUsers: () => Promise<import("mongoose").MergeType<import("mongoose").Document<unknown, {}, import("../../interfaces/IUser.js").UserDocument, {}, {}> & import("../../interfaces/IUser.js").UserDocument & Required<{
    _id: unknown;
}> & {
    __v: number;
}, Omit<{
    name: string;
    email: string;
    age: number;
}, "_id">>[]>;
export declare const seedProducts: () => Promise<import("mongoose").MergeType<import("mongoose").Document<unknown, {}, import("../../interfaces/IProduct.js").ProductDocument, {}, {}> & import("../../interfaces/IProduct.js").ProductDocument & Required<{
    _id: unknown;
}> & {
    __v: number;
}, Omit<{
    name: string;
    description: string;
    base_price: number;
    current_price: number;
    stock: number;
    price_options: {
        increase_amount: number;
        increase_type: string;
    };
    price_setting: {
        weather: {
            type: string;
            value: number;
            type_unit: string;
        };
        demand: {
            type: string;
            value: number;
            type_unit: string;
        };
        holidays: {
            type: string;
            value: number;
            type_unit: string;
        };
        gender: {
            type: string;
            value: number;
            type_unit: string;
        };
        is_peak_hours_enabled: boolean;
        peak_hours: {
            type: string;
            value: number;
            type_unit: string;
            peak_days: {
                day: string;
                hours: {
                    start: string;
                    end: string;
                }[];
            }[];
            peak_hours: {
                start: string;
                end: string;
            };
        };
        is_time_enabled: boolean;
        time_config: {
            type: string;
            value: number;
            type_unit: string;
            peak_days: {
                day: string;
                hours: {
                    start: string;
                    end: string;
                }[];
            }[];
            peak_hours: {
                start: string;
                end: string;
            };
        };
        is_season_enabled: boolean;
        season_config: {
            type: string;
            value: number;
            type_unit: string;
            seasons: string[];
        };
    };
}, "_id">>[]>;
export declare const seedUserConfigurations: (createdUsers: any[], createdProducts: any[]) => Promise<import("mongoose").MergeType<import("mongoose").Document<unknown, {}, import("../../interfaces/IUserConfiguration.js").UserConfigurationDocument, {}, {}> & import("../../interfaces/IUserConfiguration.js").UserConfigurationDocument & Required<{
    _id: unknown;
}> & {
    __v: number;
}, Omit<{
    user_id: any;
    product_id: any;
    is_weather_enabled: {
        type: string;
        value: number;
        type_unit: string;
    };
    is_demand_enabled: {
        type: string;
        value: number;
        type_unit: string;
    };
    is_holidays_enabled: {
        type: string;
        value: number;
        type_unit: string;
    };
    is_gender_enabled: {
        type: string;
        value: number;
        type_unit: string;
    };
    is_time_enabled: {
        enabled: boolean;
        peak_hours_config: {
            type: string;
            value: number;
            type_unit: string;
            peak_days: {
                day: string;
                hours: {
                    start: string;
                    end: string;
                }[];
            }[];
            peak_hours: {
                start: string;
                end: string;
            };
        };
    };
    is_season_enabled: {
        type: string;
        value: number;
        type_unit: string;
        seasons: string[];
    };
}, "_id">>[]>;
export declare const clearAllData: () => Promise<void>;
export declare const logAllCreatedData: (createdUsers: any[], createdProducts: any[], createdUserConfigurations: any[]) => void;
