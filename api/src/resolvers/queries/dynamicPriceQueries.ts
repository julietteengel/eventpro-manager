import { Product } from '../../models/Product.js';
import { calculateDynamicPrice, DynamicPriceParams } from '../../sdk/calculateDynamicPrice.js';
import { DynamicPriceResolverArgs } from '../types/resolverTypes.js';
import { ProcessedForecastItem } from '../../interfaces/IWeather.js';
import { IProduct, IPriceSetting } from '../../interfaces/IProduct.js';
import { weatherService } from '../../services/weatherService.js';
import mongoose from 'mongoose';
import connectDB from '../../config/database.js';

/**
 * Helper function to get real weather data for dynamic pricing
 */
async function getWeatherDataForPricing(location?: { city?: string; state?: string; country?: string }) {
  try {
    // Default location if none provided
    const city = location?.city || 'São Paulo';
    const country = location?.country || 'BR';
    const cityQuery = location?.state ? `${city},${location.state},${country}` : `${city},${country}`;

    console.log(`🌤️ Buscando dados meteorológicos para: ${cityQuery}`);

    // Get current weather (today)
    const currentWeather = await weatherService.getWeatherByCity(cityQuery);

    // Get forecast to find yesterday's data (use first forecast entry as approximation for "yesterday")
    const forecast = await weatherService.getForecastByCity(cityQuery);

    // Use current weather for today
    const today: ProcessedForecastItem = {
      datetime: new Date().toISOString(),
      timestamp: Math.floor(Date.now() / 1000),
      temperature: currentWeather.temperature,
      feels_like: currentWeather.feels_like,
      humidity: currentWeather.humidity,
      pressure: currentWeather.pressure,
      description: currentWeather.description,
      main: currentWeather.main,
      wind_speed: currentWeather.wind_speed,
      wind_direction: currentWeather.wind_direction,
      clouds: currentWeather.clouds,
      visibility: currentWeather.visibility,
      rain_1h: currentWeather.rain_1h,
      rain_3h: currentWeather.rain_3h,
      snow_1h: currentWeather.snow_1h,
      snow_3h: currentWeather.snow_3h,
      precipitation_probability: 0 // Current weather doesn't have probability
    };

    // Use first forecast entry as "yesterday" approximation (in real scenario, you'd need historical data)
    const yesterday: ProcessedForecastItem = forecast.forecasts[0] || {
      datetime: new Date(Date.now() - 24*60*60*1000).toISOString(),
      timestamp: Math.floor((Date.now() - 24*60*60*1000) / 1000),
      temperature: currentWeather.temperature - 3, // Slight variation for demo
      feels_like: currentWeather.feels_like - 3,
      humidity: Math.max(currentWeather.humidity - 10, 0),
      pressure: currentWeather.pressure,
      description: 'Clear sky',
      main: 'Clear',
      wind_speed: Math.max(currentWeather.wind_speed - 2, 0),
      wind_direction: currentWeather.wind_direction,
      clouds: Math.max(currentWeather.clouds - 20, 0),
      visibility: currentWeather.visibility,
      precipitation_probability: 0
    };

    console.log(`✅ Dados meteorológicos obtidos - Hoje: ${today.main} (${today.temperature}°C), Ontem: ${yesterday.main} (${yesterday.temperature}°C)`);

    return { today, yesterday };
  } catch (error) {
    console.error('❌ Erro ao buscar dados meteorológicos:', error);
    console.log('🔄 Usando dados meteorológicos padrão...');

    // Fallback to default weather data if API fails
    return {
      today: {
        main: 'Clear',
        description: 'Clear sky',
        temperature: 22,
        feels_like: 21,
        wind_speed: 3,
        humidity: 65,
        datetime: new Date().toISOString(),
        timestamp: Math.floor(Date.now() / 1000),
        pressure: 1015,
        wind_direction: 90,
        visibility: 10000,
        clouds: 20,
        precipitation_probability: 5
      },
      yesterday: {
        main: 'Clouds',
        description: 'Few clouds',
        temperature: 20,
        feels_like: 19,
        wind_speed: 5,
        humidity: 70,
        datetime: new Date(Date.now() - 24*60*60*1000).toISOString(),
        timestamp: Math.floor((Date.now() - 24*60*60*1000) / 1000),
        pressure: 1012,
        wind_direction: 180,
        visibility: 8000,
        clouds: 40,
        precipitation_probability: 15
      }
    };
  }
}

export const dynamicPriceQueries = {
  // Calculate dynamic price with provided parameters
  calculateDynamicPrice: async (_: any, { input }: DynamicPriceResolverArgs) => {
    try {
      if (!input) {
        throw new Error('Dynamic price input is required');
      }

      await connectDB();


      console.log(`🔍 Buscando produto com ID: ${input.productId}`);
      const product = await Product.findById(input.productId);
      console.log(`📦 Produto encontrado:`, product ? `${product.name} (ID: ${product.id})` : 'null');

      if (!product) {
        // Try to find any products to see if database is connected
        const totalProducts = await Product.countDocuments();
        console.log(`📊 Total de produtos na base: ${totalProducts}`);
        throw new Error(`Product not found with ID: ${input.productId}`);
      }

      // Get weather data - use provided data or fetch real data
      let weatherData = input.weatherData;
      if (!weatherData) {
        console.log('🌤️ Dados de clima não fornecidos, buscando dados reais...');
        const realWeatherData = await getWeatherDataForPricing(input.location);
        weatherData = {
          today: realWeatherData.today as ProcessedForecastItem,
          yesterday: realWeatherData.yesterday as ProcessedForecastItem
        };
      }

      // Convert input to DynamicPriceParams (product already in correct format)
      const params: DynamicPriceParams = {
        product: product,
        currentDate: input.currentDate ? new Date(input.currentDate) : undefined,
        weatherData,
        ticketsSold: input.ticketsSold,
        totalCapacity: input.totalCapacity,
        salesExpectationBreakpoints: input.salesExpectationBreakpoints?.map(bp => ({
          untilDate: new Date(bp.untilDate),
          expectedPercent: bp.expectedPercent,
          action: {
            type: bp.action.type as 'increase' | 'decrease',
            value: bp.action.value,
            type_unit: bp.action.type_unit as '%' | 'unit'
          }
        })),
        location: input.location,
        userGender: input.userGender as 'male' | 'female' | 'other'
      };

      return calculateDynamicPrice(params);
    } catch (error) {
      // Garante que sempre lancemos um Error apropriado
      console.error('❌ Erro no calculateDynamicPrice:', error);

      if (error instanceof Error) {
        throw new Error(`Error calculating dynamic price: ${error.message}`);
      } else {
        // Se for um objeto sem prototype ou outro tipo, converta para Error
        throw new Error(`Error calculating dynamic price: ${String(error)}`);
      }
    }
  },

  // Calculate dynamic price with provided parameters (alias for compatibility)
  calculateDynamicPriceWithInput: async (_: any, { input }: DynamicPriceResolverArgs) => {
    return dynamicPriceQueries.calculateDynamicPrice(_, { input });
  },

  // Calculate dynamic price with mock data for testing (now with real weather)
  calculateDynamicPriceMock: async (_: any, { productId }: { productId: string }) => {
    try {
      if (!productId) {
        throw new Error('Product ID is required');
      }

      console.log(`🔍 Buscando produto mock com ID: ${productId}`);

      // Validate productId format
      if (typeof productId !== 'string') {
        throw new Error('Invalid product ID format');
      }

      // Validate ObjectId format
      if (!mongoose.Types.ObjectId.isValid(productId)) {
        console.log(`❌ ID inválido: ${productId}`);
        throw new Error(`Invalid ObjectId format: ${productId}`);
      }

      // Get the product from database
      const product = await Product.findById(productId);
      console.log(`📦 Produto mock encontrado:`, product ? `${product.name} (ID: ${product._id})` : 'null');

      if (!product) {
        // Try to find any products to see if database is connected
        const totalProducts = await Product.countDocuments();
        console.log(`📊 Total de produtos na base: ${totalProducts}`);
        throw new Error(`Product not found with ID: ${productId}`);
      }

      // If product doesn't have dynamic pricing config, create a default one
      let dynamicPricingConfig = product.price_setting;
      if (!dynamicPricingConfig) {
        dynamicPricingConfig = {
          weather: {
            type: 'increase',
            value: 20,
            type_unit: '%'
          },
          demand: {
            type: 'increase',
            value: 15,
            type_unit: '%'
          },
          holidays: {
            type: 'increase',
            value: 25,
            type_unit: '%'
          },
          gender: {
            type: 'decrease',
            value: 10,
            type_unit: '%'
          },
          is_peak_hours_enabled: true,
          peak_hours: {
            type: 'increase',
            value: 30,
            type_unit: '%',
            peak_days: [
              {
                day: 'friday',
                hours: [{ start: '18:00', end: '22:00' }]
              },
              {
                day: 'saturday',
                hours: [{ start: '12:00', end: '23:00' }]
              }
            ],
            peak_hours: { start: '18:00', end: '22:00' }
          },
          is_time_enabled: false,
          time_config: {
            type: 'increase',
            value: 0,
            type_unit: '%',
            peak_days: [],
            peak_hours: { start: '00:00', end: '00:00' }
          },
          is_season_enabled: true,
          season_config: {
            seasons: ['summer', 'winter'],
            type: 'increase',
            value: 15,
            type_unit: '%'
          }
        };
      }

      // Get real weather data (use default location since products don't have location)
      console.log(`🌤️ Buscando dados meteorológicos reais para o produto: ${product.name}`);
      const realWeatherData = await getWeatherDataForPricing({
        city: 'São Paulo', // Default city
        country: 'BR'
      });

      // Create mock data for testing with real weather
      const mockParams: DynamicPriceParams = {
        product: product,
        currentDate: new Date(),
        weatherData: realWeatherData, // Use real weather data
        ticketsSold: Math.floor(product.stock * 0.45), // 45% of stock as "sold"
        totalCapacity: product.stock,
        salesExpectationBreakpoints: [
          {
            untilDate: new Date(),
            expectedPercent: 60,
            action: {
              type: 'decrease',
              value: 15,
              type_unit: '%'
            }
          }
        ],
        location: { country: 'BR', state: 'SP', city: 'São Paulo' },
        userGender: 'female'
      };

      return calculateDynamicPrice(mockParams);
    } catch (error) {
      // Garante que sempre lancemos um Error apropriado
      console.error('❌ Erro no calculateDynamicPriceMock:', error);

      if (error instanceof Error) {
        throw new Error(`Error calculating mock dynamic price: ${error.message}`);
      } else {
        // Se for um objeto sem prototype ou outro tipo, converta para Error
        throw new Error(`Error calculating mock dynamic price: ${String(error)}`);
      }
    }
  }
};