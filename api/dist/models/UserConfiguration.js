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
    }
}, {
    timestamps: true
});
// Criar índice composto para garantir que cada usuário só tenha uma configuração por produto
userConfigurationSchema.index({ user_id: 1, product_id: 1 }, { unique: true });
export const UserConfiguration = mongoose.model('UserConfiguration', userConfigurationSchema);
//# sourceMappingURL=UserConfiguration.js.map