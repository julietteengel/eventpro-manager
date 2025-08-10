export declare const getUserConfigurationsData: (createdUsers: any[], createdProducts: any[]) => {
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
}[];
