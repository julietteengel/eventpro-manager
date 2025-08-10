import mongoose, { Schema } from 'mongoose';
import { IEvent } from '../interfaces/IEvent.js';
import { priceSettingSchema } from './Product.js';

const eventSchema = new Schema<IEvent>({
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
  structuredDescription: {
    type: String,
    required: false,
    trim: true,
    maxlength: 2000
  },
  date: {
    type: Date,
    required: true
  },
  location: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  capacity: {
    type: Number,
    required: true,
    min: 0
  },
  ticketsSold: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  basePrice: {
    type: Number,
    required: true,
    min: 0
  },
  maxPrice: {
    type: Number,
    required: false,
    min: 0
  },
  minPrice: {
    type: Number,
    required: false,
    min: 0
  },
  dynamicPricingEnabled: {
    type: Boolean,
    default: false
  },
  dynamicPricingConfig: {
    type: priceSettingSchema,
    required: false
  }
}, {
  timestamps: true // Adiciona createdAt e updatedAt automaticamente
});

export const Event = mongoose.model<IEvent>('Event', eventSchema);