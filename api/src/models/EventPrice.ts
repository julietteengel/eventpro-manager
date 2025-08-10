import mongoose, { Schema, Document } from 'mongoose';

export interface EventPriceDocument extends Document {
  eventId: string;
  url: string;
  price?: number;
  currency?: string;
  priceType?: string; // 'starting_at', 'fixed', 'range_available', 'ocr_extracted'
  availability?: string; // 'available', 'sold_out'
  priceRange?: {
    min: number;
    max: number;
    allPrices?: number[]; // Store all found prices for analysis
  };
  scrapingMethod?: string; // 'text', 'ocr', 'api'
  confidence?: number; // OCR confidence score
  lastScraped: Date;
  isValid: boolean; // false if scraping failed
  error?: string;
  retryCount: number;
  nextRetry?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const EventPriceSchema: Schema = new Schema(
  {
    eventId: {
      type: String,
      required: true,
      unique: true,
      index: true
    },
    url: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      min: 0
    },
    currency: {
      type: String,
      default: 'BRL',
      enum: ['BRL', 'USD', 'EUR', 'GBP']
    },
    priceType: {
      type: String,
      enum: ['starting_at', 'fixed', 'range_available', 'ocr_extracted', 'estimated'],
      default: 'starting_at'
    },
    availability: {
      type: String,
      enum: ['available', 'sold_out', 'unknown'],
      default: 'unknown'
    },
    priceRange: {
      min: {
        type: Number,
        min: 0
      },
      max: {
        type: Number,
        min: 0
      }
    },
    scrapingMethod: {
      type: String,
      enum: ['text', 'ocr', 'api', 'manual'],
      default: 'text'
    },
    confidence: {
      type: Number,
      min: 0,
      max: 100
    },
    lastScraped: {
      type: Date,
      default: Date.now,
      index: true
    },
    isValid: {
      type: Boolean,
      default: false,
      index: true
    },
    error: {
      type: String
    },
    retryCount: {
      type: Number,
      default: 0,
      min: 0
    },
    nextRetry: {
      type: Date,
      index: true
    }
  },
  {
    timestamps: true
  }
);

// Indexes for performance
EventPriceSchema.index({ eventId: 1, isValid: 1 });
EventPriceSchema.index({ lastScraped: 1, isValid: 1 });
EventPriceSchema.index({ nextRetry: 1, retryCount: 1 });
EventPriceSchema.index({ createdAt: -1 });

// TTL index to auto-delete old entries after 30 days
EventPriceSchema.index({ createdAt: 1 }, { expireAfterSeconds: 30 * 24 * 60 * 60 });

// Methods
EventPriceSchema.methods.markAsValid = function(priceData: any) {
  this.price = priceData.price;
  this.currency = priceData.currency || 'BRL';
  this.priceType = priceData.type || 'starting_at';
  this.availability = priceData.availability || 'available';
  this.scrapingMethod = priceData.method || 'text';
  this.confidence = priceData.confidence;
  this.priceRange = priceData.priceRange;
  this.isValid = true;
  this.error = undefined;
  this.lastScraped = new Date();
  this.nextRetry = undefined;
};

EventPriceSchema.methods.markAsFailed = function(error: string) {
  this.isValid = false;
  this.error = error;
  this.lastScraped = new Date();
  this.retryCount += 1;
  
  // Exponential backoff: 1h, 6h, 24h, then daily
  const backoffMinutes = Math.min(60 * Math.pow(6, this.retryCount - 1), 24 * 60);
  this.nextRetry = new Date(Date.now() + backoffMinutes * 60 * 1000);
};

EventPriceSchema.methods.shouldRetry = function(): boolean {
  if (!this.nextRetry) return false;
  if (this.retryCount >= 5) return false; // Max 5 retries
  return new Date() >= this.nextRetry;
};

EventPriceSchema.methods.isExpired = function(): boolean {
  const maxAgeHours = 24; // Price data expires after 24 hours
  const expiryTime = new Date(this.lastScraped.getTime() + maxAgeHours * 60 * 60 * 1000);
  return new Date() > expiryTime;
};

// Static methods
EventPriceSchema.statics.findValidPrice = function(eventId: string) {
  return this.findOne({ eventId, isValid: true }).exec();
};

EventPriceSchema.statics.findExpiredPrices = function() {
  const maxAge = new Date(Date.now() - 24 * 60 * 60 * 1000); // 24 hours ago
  return this.find({
    $or: [
      { lastScraped: { $lt: maxAge }, isValid: true },
      { nextRetry: { $lte: new Date() }, retryCount: { $lt: 5 } }
    ]
  }).exec();
};

EventPriceSchema.statics.getRetryQueue = function() {
  return this.find({
    nextRetry: { $lte: new Date() },
    retryCount: { $lt: 5 }
  }).sort({ nextRetry: 1 }).limit(10).exec();
};

export const EventPrice = mongoose.model<EventPriceDocument>('EventPrice', EventPriceSchema);