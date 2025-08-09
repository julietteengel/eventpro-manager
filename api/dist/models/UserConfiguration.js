import mongoose, { Schema } from 'mongoose';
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
            type: String,
            enum: ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"]
        }],
    peak_hours: {
        start: { type: String, required: true },
        end: { type: String, required: true }
    }
}, { _id: false });
const timeConfigSchema = new Schema({
    enabled: {
        type: Boolean,
        required: true,
        default: false
    },
    peak_hours_config: {
        type: peakHoursConfigSchema,
        required: true,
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
    }
}, { _id: false });
const userConfigurationSchema = new Schema({
    user_id: {
        type: String,
        required: true,
        ref: 'User'
    },
    product_id: {
        type: String,
        required: true,
        ref: 'Product'
    },
    is_weather_enabled: {
        type: configOptionSchema,
        required: true,
        default: () => ({
            type: "increase",
            value: 0,
            type_unit: "%"
        })
    },
    is_demand_enabled: {
        type: configOptionSchema,
        required: true,
        default: () => ({
            type: "increase",
            value: 0,
            type_unit: "%"
        })
    },
    is_holidays_enabled: {
        type: configOptionSchema,
        required: true,
        default: () => ({
            type: "increase",
            value: 0,
            type_unit: "%"
        })
    },
    is_gender_enabled: {
        type: configOptionSchema,
        required: true,
        default: () => ({
            type: "increase",
            value: 0,
            type_unit: "%"
        })
    },
    is_time_enabled: {
        type: timeConfigSchema,
        required: true,
        default: () => ({
            enabled: false,
            peak_hours_config: {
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
// Criar índice composto para garantir que cada usuário só tenha uma configuração por produto
userConfigurationSchema.index({ user_id: 1, product_id: 1 }, { unique: true });
export const UserConfiguration = mongoose.model('UserConfiguration', userConfigurationSchema);
//# sourceMappingURL=UserConfiguration.js.map