export declare const productsData: {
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
            peak_days: string[];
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
            peak_days: string[];
            peak_hours: {
                start: string;
                end: string;
            };
        };
    };
}[];
