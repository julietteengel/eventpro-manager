import mongoose, { Document, Schema } from 'mongoose';

export interface IConfigOption {
  type: "increase" | "decrease";
  value: number;
  type_unit: "%" | "unit";
}

export interface IUserConfiguration {
  user_id: string;
  product_id: string;
  is_weather_enabled: IConfigOption;
  is_demand_enabled: IConfigOption;
  is_holidays_enabled: IConfigOption;
  is_gender_enabled: IConfigOption;
}

export interface UserConfigurationDocument extends IUserConfiguration, Document {
  createdAt: Date;
  updatedAt: Date;
}

const configOptionSchema = new Schema<IConfigOption>({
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

const userConfigurationSchema = new Schema<UserConfigurationDocument>({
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

export const UserConfiguration = mongoose.model<UserConfigurationDocument>('UserConfiguration', userConfigurationSchema);
