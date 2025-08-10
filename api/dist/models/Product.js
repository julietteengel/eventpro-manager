import mongoose, { Schema } from 'mongoose';
const priceOptionsSchema = new Schema({
    increase_amount: {
        type: Number,
        required: true,
        default: 0,
        min: 0
    },
    increase_type: {
        type: String,
        required: true,
        enum: ["%", "UNIT"],
        default: "%"
    }
}, { _id: false });
const configOptionSchema = new Schema({
    type: {
        type: String,
        required: true,
        enum: ["increase", "decrease"],
        default: "increase"
    },
    value: {
        type: Number,
        required: true,
        default: 0,
        min: 0
    },
    type_unit: {
        type: String,
        required: true,
        enum: ["%", "unit"],
        default: "%"
    }
}, { _id: false });
const peakHoursConfigSchema = new Schema({
    type: {
        type: String,
        required: true,
        enum: ["increase", "decrease"],
        default: "increase"
    },
    value: {
        type: Number,
        required: true,
        default: 0,
        min: 0
    },
    type_unit: {
        type: String,
        required: true,
        enum: ["%", "unit"],
        default: "%"
    },
    peak_days: [{
            day: {
                type: String,
                required: true,
                enum: ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"]
            },
            hours: [{
                    start: { type: String, required: true },
                    end: { type: String, required: true }
                }]
        }],
    peak_hours: {
        start: { type: String, required: true, default: "09:00" },
        end: { type: String, required: true, default: "17:00" }
    }
}, { _id: false });
const seasonConfigSchema = new Schema({
    type: {
        type: String,
        required: true,
        enum: ["increase", "decrease"],
        default: "increase"
    },
    value: {
        type: Number,
        required: true,
        default: 0,
        min: 0
    },
    type_unit: {
        type: String,
        required: true,
        enum: ["%", "unit"],
        default: "%"
    },
    seasons: [{
            type: String,
            enum: ["spring", "summer", "autumn", "winter"]
        }]
}, { _id: false });
const priceSettingSchema = new Schema({
    weather: {
        type: configOptionSchema,
        required: false,
        default: () => ({
            type: "increase",
            value: 0,
            type_unit: "%"
        })
    },
    demand: {
        type: configOptionSchema,
        required: false,
        default: () => ({
            type: "increase",
            value: 0,
            type_unit: "%"
        })
    },
    holidays: {
        type: configOptionSchema,
        required: false,
        default: () => ({
            type: "increase",
            value: 0,
            type_unit: "%"
        })
    },
    gender: {
        type: configOptionSchema,
        required: false,
        default: () => ({
            type: "increase",
            value: 0,
            type_unit: "%"
        })
    },
    is_peak_hours_enabled: {
        type: Boolean,
        required: false,
        default: false
    },
    peak_hours: {
        type: peakHoursConfigSchema,
        required: false,
        default: () => ({
            type: "increase",
            value: 0,
            type_unit: "%",
            peak_days: [],
            peak_hours: {
                start: "09:00",
                end: "17:00"
            }
        })
    },
    is_time_enabled: {
        type: Boolean,
        required: false,
        default: false
    },
    time_config: {
        type: peakHoursConfigSchema,
        required: false,
        default: () => ({
            type: "increase",
            value: 0,
            type_unit: "%",
            peak_days: [],
            peak_hours: {
                start: "09:00",
                end: "17:00"
            }
        })
    },
    is_season_enabled: {
        type: Boolean,
        required: false,
        default: false
    },
    season_config: {
        type: seasonConfigSchema,
        required: false,
        default: () => ({
            type: "increase",
            value: 0,
            type_unit: "%",
            seasons: []
        })
    }
}, { _id: false });
const productSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        maxlength: 200
    },
    description: {
        type: String,
        required: true,
        trim: true,
        maxlength: 1000
    },
    base_price: {
        type: Number,
        required: true,
        min: 0
    },
    current_price: {
        type: Number,
        required: true,
        min: 0
    },
    stock: {
        type: Number,
        required: true,
        default: 0,
        min: 0
    },
    price_options: {
        type: priceOptionsSchema,
        required: true,
        default: () => ({
            increase_amount: 0,
            increase_type: "%"
        })
    },
    price_setting: {
        type: priceSettingSchema,
        required: true,
        default: () => ({
            weather: {
                type: "increase",
                value: 0,
                type_unit: "%"
            },
            demand: {
                type: "increase",
                value: 0,
                type_unit: "%"
            },
            holidays: {
                type: "increase",
                value: 0,
                type_unit: "%"
            },
            gender: {
                type: "increase",
                value: 0,
                type_unit: "%"
            },
            is_peak_hours_enabled: false,
            peak_hours: {
                type: "increase",
                value: 0,
                type_unit: "%",
                peak_days: [],
                peak_hours: {
                    start: "09:00",
                    end: "17:00"
                }
            },
            is_time_enabled: false,
            time_config: {
                type: "increase",
                value: 0,
                type_unit: "%",
                peak_days: [],
                peak_hours: {
                    start: "09:00",
                    end: "17:00"
                }
            }
        })
    }
}, {
    timestamps: true
});
// Middleware para definir current_price igual ao base_price se não fornecido
productSchema.pre('save', function (next) {
    if (this.isNew && !this.current_price) {
        this.current_price = this.base_price;
    }
    next();
});
export const Product = mongoose.model('Product', productSchema);
//# sourceMappingURL=Product.js.map