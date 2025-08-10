import { User } from '../models/User.js';
import { Product } from '../models/Product.js';
import { UserConfiguration } from '../models/UserConfiguration.js';
import { weatherService } from '../services/weatherService.js';
import { eventsService } from '../services/eventsService.js';
import { priceJobService } from '../services/priceJobService.js';
import { debugService } from '../services/debugService.js';
import { UserDocument } from '../interfaces/IUser.js';
import { ProductDocument } from '../interfaces/IProduct.js';
import { UserConfigurationDocument } from '../interfaces/IUserConfiguration.js';
import { ProcessedWeatherData, WeatherQueryArgs, ProcessedForecastData } from '../interfaces/IWeather.js';
import { ProcessedEventsResponse, EventsQueryArgs } from '../interfaces/IEvents.js';
import {
  CreateUserInput,
  UpdateUserInput,
  CreateProductInput,
  UpdateProductInput,
  CreateUserConfigurationInput,
  UpdateUserConfigurationInput,
  GraphQLContext
} from '../types/index.js';

interface UserResolverArgs {
  id?: string;
  input?: CreateUserInput | UpdateUserInput;
}

interface ProductResolverArgs {
  id?: string;
  input?: CreateProductInput | UpdateProductInput;
}

interface UserConfigurationResolverArgs {
  id?: string;
  user_id?: string;
  product_id?: string;
  input?: CreateUserConfigurationInput | UpdateUserConfigurationInput;
}

interface WeatherResolverArgs {
  input?: WeatherQueryArgs;
  city?: string;
  lat?: number;
  lon?: number;
  units?: string;
}

interface EventsResolverArgs {
  input?: EventsQueryArgs;
  city?: string;
  countryCode?: string;
  startDate?: string;
  endDate?: string;
  category?: string;
  lat?: number;
  lon?: number;
  radius?: number;
  keyword?: string;
}

export const resolvers = {
  Query: {
    // Get all users
    users: async (): Promise<UserDocument[]> => {
      try {
        return await User.find().sort({ createdAt: -1 });
      } catch (error: any) {
        throw new Error(`Error fetching users: ${error.message}`);
      }
    },

    // Get a user by ID
    user: async (parent: any, args: UserResolverArgs): Promise<UserDocument | null> => {
      try {
        const user = await User.findById(args.id);
        if (!user) {
          throw new Error('User not found');
        }
        return user;
      } catch (error: any) {
        throw new Error(`Error fetching user: ${error.message}`);
      }
    },

    // Get all products
    products: async (): Promise<ProductDocument[]> => {
      try {
        return await Product.find().sort({ createdAt: -1 });
      } catch (error: any) {
        throw new Error(`Error fetching products: ${error.message}`);
      }
    },

    // Get a product by ID
    product: async (parent: any, args: ProductResolverArgs): Promise<ProductDocument | null> => {
      try {
        const product = await Product.findById(args.id);
        if (!product) {
          throw new Error('Product not found');
        }
        return product;
      } catch (error: any) {
        throw new Error(`Error fetching product: ${error.message}`);
      }
    },

    // Get all user configurations
    userConfigurations: async (): Promise<UserConfigurationDocument[]> => {
      try {
        return await UserConfiguration.find().sort({ createdAt: -1 });
      } catch (error: any) {
        throw new Error(`Error fetching user configurations: ${error.message}`);
      }
    },

    // Get a user configuration by ID
    userConfiguration: async (parent: any, args: UserConfigurationResolverArgs): Promise<UserConfigurationDocument | null> => {
      try {
        const config = await UserConfiguration.findById(args.id);
        if (!config) {
          throw new Error('User configuration not found');
        }
        return config;
      } catch (error: any) {
        throw new Error(`Error fetching user configuration: ${error.message}`);
      }
    },

    // Get a user configuration by user ID
    userConfigurationByUserId: async (parent: any, args: UserConfigurationResolverArgs): Promise<UserConfigurationDocument | null> => {
      try {
        const config = await UserConfiguration.findOne({ user_id: args.user_id });
        if (!config) {
          throw new Error('User configuration not found for this user');
        }
        return config;
      } catch (error: any) {
        throw new Error(`Error fetching user configuration: ${error.message}`);
      }
    },


    // Forecast queries
    forecast: async (parent: any, args: WeatherResolverArgs): Promise<ProcessedForecastData> => {
      try {
        if (!args.input) {
          throw new Error('Forecast input is required');
        }
        return await weatherService.getForecast(args.input);
      } catch (error: any) {
        throw new Error(`Error fetching forecast: ${error.message}`);
      }
    },

    forecastByCity: async (parent: any, args: WeatherResolverArgs): Promise<ProcessedForecastData> => {
      try {
        if (!args.city) {
          throw new Error('City name is required');
        }
        const units = (args.units as 'metric' | 'imperial' | 'kelvin') || 'metric';
        return await weatherService.getForecastByCity(args.city, units);
      } catch (error: any) {
        throw new Error(`Error fetching forecast for ${args.city}: ${error.message}`);
      }
    },

    forecastByCoordinates: async (parent: any, args: WeatherResolverArgs): Promise<ProcessedForecastData> => {
      try {
        if (args.lat === undefined || args.lon === undefined) {
          throw new Error('Latitude and longitude are required');
        }
        const units = (args.units as 'metric' | 'imperial' | 'kelvin') || 'metric';
        return await weatherService.getForecastByCoordinates(args.lat, args.lon, units);
      } catch (error: any) {
        throw new Error(`Error fetching forecast for coordinates (${args.lat}, ${args.lon}): ${error.message}`);
      }
    },

    // Events queries
    events: async (parent: any, args: EventsResolverArgs): Promise<ProcessedEventsResponse> => {
      try {
        if (!args.input) {
          throw new Error('Events input is required');
        }
        return await eventsService.getEvents(args.input);
      } catch (error: any) {
        throw new Error(`Error fetching events: ${error.message}`);
      }
    },

    eventsByCity: async (parent: any, args: EventsResolverArgs): Promise<ProcessedEventsResponse> => {
      try {
        if (!args.city) {
          throw new Error('City name is required');
        }
        return await eventsService.getEventsByCity(
          args.city,
          args.countryCode,
          args.startDate,
          args.endDate,
          args.category
        );
      } catch (error: any) {
        throw new Error(`Error fetching events for ${args.city}: ${error.message}`);
      }
    },

    eventsByCoordinates: async (parent: any, args: EventsResolverArgs): Promise<ProcessedEventsResponse> => {
      try {
        if (args.lat === undefined || args.lon === undefined) {
          throw new Error('Latitude and longitude are required');
        }
        return await eventsService.getEventsByCoordinates(
          args.lat,
          args.lon,
          args.radius || 25,
          args.startDate,
          args.endDate
        );
      } catch (error: any) {
        throw new Error(`Error fetching events for coordinates (${args.lat}, ${args.lon}): ${error.message}`);
      }
    },

    searchEvents: async (parent: any, args: EventsResolverArgs): Promise<ProcessedEventsResponse> => {
      try {
        if (!args.keyword) {
          throw new Error('Search keyword is required');
        }
        return await eventsService.searchEvents(
          args.keyword,
          args.city,
          args.category,
          args.startDate
        );
      } catch (error: any) {
        throw new Error(`Error searching events with keyword "${args.keyword}": ${error.message}`);
      }
    },

    // Get detailed event information by ID
    eventDetails: async (parent: any, args: { id: string }): Promise<any> => {
      try {
        if (!args.id) {
          throw new Error('Event ID is required');
        }
        const details = await eventsService.getEventDetails(args.id);
        
        return {
          name: details.name,
          id: details.id,
          url: details.url,
          priceRanges: JSON.stringify(details.priceRanges || []),
          pleaseNote: details.pleaseNote,
          ticketLimit: JSON.stringify(details.ticketLimit || {})
        };
      } catch (error: any) {
        throw new Error(`Error fetching event details: ${error.message}`);
      }
    },

    // Get events with cached prices (fast)
    eventsWithCachedPrices: async (parent: any, args: EventsResolverArgs): Promise<ProcessedEventsResponse> => {
      try {
        if (!args.city) {
          throw new Error('City name is required');
        }
        
        // Get events normally
        const eventsResponse = await eventsService.getEventsByCity(
          args.city,
          args.countryCode,
          args.startDate,
          args.endDate,
          args.category
        );

        // Enhance with cached prices
        const eventsWithPrices = await Promise.all(
          eventsResponse.events.map(async (event) => {
            const cachedPrice = await priceJobService.getCachedPrice(event.id);
            
            if (cachedPrice) {
              return {
                ...event,
                priceRange: {
                  min: cachedPrice.min,
                  max: cachedPrice.max,
                  currency: cachedPrice.currency
                },
                priceInfo: {
                  type: cachedPrice.type,
                  availability: cachedPrice.availability,
                  lastUpdated: cachedPrice.lastUpdated,
                  method: cachedPrice.method,
                  confidence: cachedPrice.confidence
                }
              };
            }
            
            return event;
          })
        );

        return {
          ...eventsResponse,
          events: eventsWithPrices
        };

      } catch (error: any) {
        throw new Error(`Error fetching events with cached prices for ${args.city}: ${error.message}`);
      }
    },

    // Get events with scraped prices (slow, for testing)
    eventsWithPrices: async (parent: any, args: EventsResolverArgs): Promise<ProcessedEventsResponse> => {
      try {
        if (!args.city) {
          throw new Error('City name is required');
        }
        const eventsArgs = {
          city: args.city,
          countryCode: args.countryCode,
          startDateTime: args.startDate,
          endDateTime: args.endDate,
          segmentName: args.category
        };
        return await eventsService.getEventsWithPrices(eventsArgs);
      } catch (error: any) {
        throw new Error(`Error fetching events with prices for ${args.city}: ${error.message}`);
      }
    },


    // Get price scraping job status and stats
    priceScrapingStatus: async (): Promise<any> => {
      try {
        const status = priceJobService.getStatus();
        const stats = await priceJobService.getStats();
        
        return {
          isRunning: status.isRunning,
          queueLength: status.queueLength,
          totalPrices: stats.total,
          validPrices: stats.valid,
          failedPrices: stats.failed,
          needsRetry: stats.needsRetry,
          successRate: stats.successRate
        };
      } catch (error: any) {
        throw new Error(`Error getting price scraping status: ${error.message}`);
      }
    },

  },

  Mutation: {
    // Create a new user
    createUser: async (parent: any, args: { input: CreateUserInput }): Promise<UserDocument> => {
      try {
        const newUser = new User(args.input);
        return await newUser.save();
      } catch (error: any) {
        if (error.code === 11000) {
          throw new Error('Email already exists');
        }
        throw new Error(`Error creating user: ${error.message}`);
      }
    },

    // Update a user
    updateUser: async (parent: any, args: { id: string; input: UpdateUserInput }): Promise<UserDocument | null> => {
      try {
        const updatedUser = await User.findByIdAndUpdate(
          args.id,
          args.input,
          { new: true, runValidators: true }
        );

        if (!updatedUser) {
          throw new Error('User not found');
        }

        return updatedUser;
      } catch (error: any) {
        if (error.code === 11000) {
          throw new Error('Email already exists');
        }
        throw new Error(`Error updating user: ${error.message}`);
      }
    },

    // Delete a user
    deleteUser: async (parent: any, args: { id: string }): Promise<boolean> => {
      try {
        const deletedUser = await User.findByIdAndDelete(args.id);
        return !!deletedUser;
      } catch (error: any) {
        throw new Error(`Error deleting user: ${error.message}`);
      }
    },

    // Create a new product
    createProduct: async (parent: any, args: { input: CreateProductInput }): Promise<ProductDocument> => {
      try {
        const newProduct = new Product(args.input);
        return await newProduct.save();
      } catch (error: any) {
        throw new Error(`Error creating product: ${error.message}`);
      }
    },

    // Update a product
    updateProduct: async (parent: any, args: { id: string; input: UpdateProductInput }): Promise<ProductDocument | null> => {
      try {
        const updatedProduct = await Product.findByIdAndUpdate(
          args.id,
          args.input,
          { new: true, runValidators: true }
        );

        if (!updatedProduct) {
          throw new Error('Product not found');
        }

        return updatedProduct;
      } catch (error: any) {
        throw new Error(`Error updating product: ${error.message}`);
      }
    },

    // Delete a product
    deleteProduct: async (parent: any, args: { id: string }): Promise<boolean> => {
      try {
        const deletedProduct = await Product.findByIdAndDelete(args.id);
        return !!deletedProduct;
      } catch (error: any) {
        throw new Error(`Error deleting product: ${error.message}`);
      }
    },

    // Create a new user configuration
    createUserConfiguration: async (parent: any, args: { input: CreateUserConfigurationInput }): Promise<UserConfigurationDocument> => {
      try {
        const newConfig = new UserConfiguration(args.input);
        return await newConfig.save();
      } catch (error: any) {
        if (error.code === 11000) {
          throw new Error('User configuration already exists for this user');
        }
        throw new Error(`Error creating user configuration: ${error.message}`);
      }
    },

    // Update a user configuration
    updateUserConfiguration: async (parent: any, args: { id: string; input: UpdateUserConfigurationInput }): Promise<UserConfigurationDocument | null> => {
      try {
        const updatedConfig = await UserConfiguration.findByIdAndUpdate(
          args.id,
          args.input,
          { new: true, runValidators: true }
        );

        if (!updatedConfig) {
          throw new Error('User configuration not found');
        }

        return updatedConfig;
      } catch (error: any) {
        throw new Error(`Error updating user configuration: ${error.message}`);
      }
    },

    // Delete a user configuration
    deleteUserConfiguration: async (parent: any, args: { id: string }): Promise<boolean> => {
      try {
        const deletedConfig = await UserConfiguration.findByIdAndDelete(args.id);
        return !!deletedConfig;
      } catch (error: any) {
        throw new Error(`Error deleting user configuration: ${error.message}`);
      }
    },

    // Start background price scraping job
    startPriceScraping: async (parent: any, args: { 
      city: string; 
      countryCode?: string;
      startDate?: string;
      endDate?: string;
    }): Promise<any> => {
      try {
        if (!args.city) {
          throw new Error('City name is required');
        }
        
        const result = await priceJobService.startPriceScraping(
          args.city, 
          args.countryCode,
          args.startDate,
          args.endDate
        );
        
        return {
          success: true,
          message: `Price scraping started for ${args.city}`,
          processed: result.processed,
          successful: result.successful,
          failed: result.failed,
          errors: result.errors
        };
      } catch (error: any) {
        return {
          success: false,
          message: error.message,
          processed: 0,
          successful: 0,
          failed: 0,
          errors: [error.message]
        };
      }
    },

    // Clear price cache for debugging
    clearPriceCache: async (): Promise<any> => {
      try {
        const deletedCount = await debugService.clearCityPriceCache('São Paulo');
        return {
          success: true,
          message: `Cleared ${deletedCount} cached prices`,
          deletedCount
        };
      } catch (error: any) {
        return {
          success: false,
          message: error.message,
          deletedCount: 0
        };
      }
    }
  }
};