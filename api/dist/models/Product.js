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
const priceSettingSchema = new Schema({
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
            is_weather_enabled: {
                type: "increase",
                value: 0,
                type_unit: "%"
            },
            is_demand_enabled: {
                type: "increase",
                value: 0,
                type_unit: "%"
            },
            is_holidays_enabled: {
                type: "increase",
                value: 0,
                type_unit: "%"
            },
            is_gender_enabled: {
                type: "increase",
                value: 0,
                type_unit: "%"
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