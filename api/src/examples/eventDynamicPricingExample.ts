import { Event } from '../models/Event.js';
import connectDB from '../config/database.js';

async function testEventDynamicPricing() {
  try {
    console.log('🔄 Conectando ao banco de dados...');
    await connectDB();

    console.log('📦 Buscando evento do banco...');
    const event = await Event.findOne().lean();

    if (!event) {
      console.log('❌ Nenhum evento encontrado no banco');
      console.log('📝 Criando evento de exemplo...');

      // Create a sample event with dynamic pricing configuration
      const newEvent = new Event({
        name: 'Festival de Verão',
        description: 'Um incrível festival de música ao ar livre',
        date: new Date('2024-12-25'),
        location: 'São Paulo, SP',
        capacity: 1000,
        ticketsSold: 450,
        basePrice: 120.00,
        maxPrice: 200.00,
        minPrice: 80.00,
        dynamicPricingEnabled: true,
        dynamicPricingConfig: {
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
        }
      });

      const savedEvent = await newEvent.save();
      console.log(`✅ Evento criado com sucesso: ${savedEvent.name}`);
      console.log(`🆔 Event ID: ${savedEvent._id}`);
      console.log(`💰 Preço base: R$ ${savedEvent.basePrice}`);
      console.log(`🎫 Ingressos vendidos: ${savedEvent.ticketsSold}/${savedEvent.capacity}`);
      console.log(`🔧 Dynamic Pricing habilitado: ${savedEvent.dynamicPricingEnabled}`);

      return savedEvent._id;
    }

    console.log(`✅ Evento encontrado: ${event.name}`);
    console.log(`🆔 Event ID: ${event._id}`);
    console.log(`💰 Preço base: R$ ${event.basePrice}`);
    console.log(`🎫 Ingressos vendidos: ${event.ticketsSold}/${event.capacity}`);
    console.log(`🔧 Dynamic Pricing habilitado: ${event.dynamicPricingEnabled}`);

    return event._id;

  } catch (error) {
    console.error('❌ Erro durante a configuração do evento:', error);
    throw error;
  }
}

async function main() {
  try {
    const eventId = await testEventDynamicPricing();

    console.log('\n📋 Para testar a query GraphQL, use:');
    console.log('='.repeat(60));

    console.log('\n🔍 Query 1 - calculateDynamicPriceMock (com dados meteorológicos reais):');
    console.log(`
query {
  calculateDynamicPriceMock(eventId: "${eventId}") {
    originalPrice
    finalPrice
    totalAdjustmentValue
    totalAdjustmentPercent
    appliedMultipliers {
      weather
      demand
      holidays
      season
      peakHours
      gender
    }
    adjustmentDetails {
      weather {
        basePrice
        adjustedPrice
        adjustmentValue
        adjustmentPercent
        adjustmentType
        wasAdjusted
      }
      holidays {
        basePrice
        adjustedPrice
        adjustmentValue
        adjustmentPercent
        adjustmentType
        wasAdjusted
      }
      season {
        basePrice
        adjustedPrice
        adjustmentValue
        adjustmentPercent
        adjustmentType
        wasAdjusted
      }
    }
    breakdown {
      base
      afterWeather
      afterDemand
      afterHolidays
      afterSeason
      afterPeakHours
      afterGender
    }
  }
}
    `);

    console.log('\n🔍 Query 2 - calculateDynamicPrice (com dados meteorológicos automáticos):');
    console.log(`
query {
  calculateDynamicPrice(input: {
    eventId: "${eventId}"
    reservationDate: "2024-12-25T19:00:00Z"
    currentDate: "2024-12-20T10:00:00Z"
    ticketsSold: 600
    totalCapacity: 1000
    location: {
      country: "BR"
      state: "SP"
      city: "São Paulo"
    }
    userGender: "female"
  }) {
    originalPrice
    finalPrice
    totalAdjustmentValue
    totalAdjustmentPercent
    appliedMultipliers {
      weather
      demand
      holidays
      season
      peakHours
      gender
    }
    breakdown {
      base
      afterWeather
      afterDemand
      afterHolidays
      afterSeason
      afterPeakHours
      afterGender
    }
  }
}
    `);

    console.log('\n✅ Teste concluído! Use as queries acima no GraphQL Playground.');
    console.log('\n🌤️ NOVIDADE: Agora ambas as queries usam dados meteorológicos REAIS!');
    console.log('   - calculateDynamicPriceMock: busca automaticamente dados do clima para a localização do evento');
    console.log('   - calculateDynamicPrice: busca dados meteorológicos quando não fornecidos no input');
    console.log('   - Dados obtidos via weatherService.getWeatherByCity() e getForecastByCity()');
    console.log('   - Sistema de fallback automático em caso de falha na API meteorológica');

  } catch (error) {
    console.error('❌ Erro durante o teste:', error);
  } finally {
    process.exit(0);
  }
}

main();
