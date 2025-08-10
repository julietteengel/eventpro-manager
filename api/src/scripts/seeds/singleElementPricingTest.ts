import { Event } from '../../models/Event.js';
import { IEvent } from '../../interfaces/IEvent.js';
import { IPriceSetting } from '../../interfaces/IProduct.js';
import connectDB from '../../config/database.js';

/**
 * Seed específica para testar UM ÚNICO elemento do cálculo dinâmico
 * Esta seed cria eventos focados em testar elementos isolados
 */

// Evento focado APENAS no ajuste meteorológico
const weatherOnlyEvent: Partial<IEvent> = {
  name: 'Festival Meteorológico - Teste Weather',
  description: 'Evento específico para testar APENAS o ajuste meteorológico',
  date: new Date('2024-12-25T20:00:00Z'), // Christmas evening
  location: 'São Paulo, SP',
  capacity: 500,
  ticketsSold: 150, // 30% ocupação
  basePrice: 100.00,
  maxPrice: 200.00,
  minPrice: 50.00,
  dynamicPricingEnabled: true,
  dynamicPricingConfig: {
    // ✅ APENAS Weather habilitado
    weather: {
      type: 'increase',
      value: 25, // 25% de aumento quando chuva
      type_unit: '%'
    }
  }
};

// Evento focado APENAS no ajuste de demanda
const demandOnlyEvent: Partial<IEvent> = {
  name: 'Concerto Demanda - Teste Demand',
  description: 'Evento específico para testar APENAS o ajuste de demanda',
  date: new Date('2024-12-20T19:00:00Z'),
  location: 'Rio de Janeiro, RJ',
  capacity: 1000,
  ticketsSold: 750, // 75% ocupação (alta demanda)
  basePrice: 80.00,
  maxPrice: 150.00,
  minPrice: 40.00,
  dynamicPricingEnabled: true,
  dynamicPricingConfig: {
    // ✅ APENAS Demand habilitado
    demand: {
      type: 'increase',
      value: 20, // 20% de aumento por alta demanda
      type_unit: '%'
    }
  }
};

// Evento focado APENAS no ajuste de feriados
const holidayOnlyEvent: Partial<IEvent> = {
  name: 'Show de Natal - Teste Holiday',
  description: 'Evento específico para testar APENAS o ajuste de feriados',
  date: new Date('2024-12-25T21:00:00Z'), // Christmas - feriado nacional
  location: 'Brasília, DF',
  capacity: 800,
  ticketsSold: 200, // 25% ocupação
  basePrice: 120.00,
  maxPrice: 250.00,
  minPrice: 60.00,
  dynamicPricingEnabled: true,
  dynamicPricingConfig: {
    // ✅ APENAS Holidays habilitado
    holidays: {
      type: 'increase',
      value: 30, // 30% de aumento em feriados
      type_unit: '%'
    }
  }
};

// Evento focado APENAS no ajuste sazonal
const seasonOnlyEvent: Partial<IEvent> = {
  name: 'Festival de Verão - Teste Season',
  description: 'Evento específico para testar APENAS o ajuste sazonal',
  date: new Date('2024-12-22T18:00:00Z'), // Início do verão
  location: 'Salvador, BA',
  capacity: 1200,
  ticketsSold: 400, // 33% ocupação
  basePrice: 90.00,
  maxPrice: 180.00,
  minPrice: 45.00,
  dynamicPricingEnabled: true,
  dynamicPricingConfig: {
    // ✅ APENAS Season habilitado
    is_season_enabled: true,
    season_config: {
      seasons: ['summer'], // Apenas verão
      type: 'increase',
      value: 18, // 18% de aumento no verão
      type_unit: '%'
    }
  }
};

// Evento focado APENAS no ajuste de horário de pico
const peakHoursOnlyEvent: Partial<IEvent> = {
  name: 'Balada Noturna - Teste Peak Hours',
  description: 'Evento específico para testar APENAS o ajuste de horário de pico',
  date: new Date('2024-12-21T22:00:00Z'), // Sexta-feira 22h = horário de pico
  location: 'Belo Horizonte, MG',
  capacity: 600,
  ticketsSold: 180, // 30% ocupação
  basePrice: 70.00,
  maxPrice: 140.00,
  minPrice: 35.00,
  dynamicPricingEnabled: true,
  dynamicPricingConfig: {
    // ✅ APENAS Peak Hours habilitado
    is_peak_hours_enabled: true,
    peak_hours: {
      type: 'increase',
      value: 35, // 35% de aumento em horário de pico
      type_unit: '%',
      peak_days: [
        {
          day: 'friday',
          hours: [{ start: '20:00', end: '23:59' }]
        },
        {
          day: 'saturday',
          hours: [{ start: '18:00', end: '23:59' }]
        }
      ],
      peak_hours: { start: '20:00', end: '23:59' }
    }
  }
};

// Evento focado APENAS no ajuste de gênero
const genderOnlyEvent: Partial<IEvent> = {
  name: 'Show Feminino - Teste Gender',
  description: 'Evento específico para testar APENAS o ajuste de gênero',
  date: new Date('2024-12-28T19:30:00Z'),
  location: 'Porto Alegre, RS',
  capacity: 900,
  ticketsSold: 270, // 30% ocupação
  basePrice: 110.00,
  maxPrice: 220.00,
  minPrice: 55.00,
  dynamicPricingEnabled: true,
  dynamicPricingConfig: {
    // ✅ APENAS Gender habilitado
    gender: {
      type: 'decrease',
      value: 15, // 15% de desconto para mulheres
      type_unit: '%'
    }
  }
};

export async function seedSingleElementTests() {
  try {
    console.log('🧪 ============ CRIANDO EVENTOS DE TESTE UNITÁRIO ============');

    console.log('🔗 Conectando ao banco de dados...');
    await connectDB();
    console.log('✅ Conectado ao banco!');

    // Limpar eventos de teste existentes
    console.log('🧹 Limpando eventos de teste existentes...');
    const deleteResult = await Event.deleteMany({
      name: {
        $regex: /Teste (Weather|Demand|Holiday|Season|Peak Hours|Gender)/
      }
    });
    console.log(`🗑️ Removidos ${deleteResult.deletedCount} eventos antigos`);

    const events = [
      weatherOnlyEvent,
      demandOnlyEvent,
      holidayOnlyEvent,
      seasonOnlyEvent,
      peakHoursOnlyEvent,
      genderOnlyEvent
    ];

    const savedEvents = [];

    console.log(`📦 Criando ${events.length} eventos de teste...`);

    for (let i = 0; i < events.length; i++) {
      const eventData = events[i];
      console.log(`\n${i + 1}/${events.length} Criando: ${eventData.name}`);

      try {
        const event = new Event(eventData);
        const saved = await event.save();
        savedEvents.push(saved);

        console.log(`✅ Criado: ${saved.name}`);
        console.log(`   🆔 ID: ${saved._id}`);
        console.log(`   💰 Preço base: R$ ${saved.basePrice}`);
        console.log(`   🎯 Elemento testado: ${getTestedElement(saved.dynamicPricingConfig!)}`);
      } catch (eventError) {
        console.error(`❌ Erro ao criar evento ${eventData.name}:`, eventError);
        throw eventError;
      }
    }

    console.log('🎯 ============ INSTRUÇÕES DE TESTE ============');
    console.log('Para testar cada elemento isoladamente, use estas queries GraphQL:\n');

    savedEvents.forEach(event => {
      const element = getTestedElement(event.dynamicPricingConfig!);
      console.log(`📋 ${element.toUpperCase()}:`);
      console.log(`query Test${element} {`);
      console.log(`  calculateDynamicPriceMock(eventId: "${event._id}") {`);
      console.log(`    originalPrice`);
      console.log(`    finalPrice`);
      console.log(`    totalAdjustmentValue`);
      console.log(`    totalAdjustmentPercent`);
      console.log(`    adjustmentDetails {`);
      console.log(`      ${element} {`);
      console.log(`        basePrice`);
      console.log(`        adjustedPrice`);
      console.log(`        adjustmentValue`);
      console.log(`        adjustmentPercent`);
      console.log(`        wasAdjusted`);
      console.log(`      }`);
      console.log(`    }`);
      console.log(`  }`);
      console.log(`}\n`);
    });

    console.log('🔍 EXPECTATIVAS DE RESULTADO:');
    console.log('• Weather Test: Deve aplicar +25% se houver chuva nos dados meteorológicos');
    console.log('• Demand Test: Deve aplicar +20% por alta ocupação (75%)');
    console.log('• Holiday Test: Deve aplicar +30% por ser Natal (25/12)');
    console.log('• Season Test: Deve aplicar +18% por ser verão (22/12)');
    console.log('• Peak Hours Test: Deve aplicar +35% por ser sexta 22h');
    console.log('• Gender Test: Deve aplicar -15% se userGender for "female"');

    return savedEvents;

  } catch (error) {
    console.error('❌ Erro ao criar eventos de teste:', error);
    throw error;
  }
}

function getTestedElement(config: any): string {
  if (config.weather) return 'weather';
  if (config.demand) return 'demand';
  if (config.holidays) return 'holidays';
  if (config.is_season_enabled) return 'season';
  if (config.is_peak_hours_enabled) return 'peakHours';
  if (config.gender) return 'gender';
  return 'unknown';
}

// Executar se chamado diretamente
if (import.meta.url === `file://${process.argv[1]}`) {
  console.log('🚀 Iniciando seed de elementos únicos...');
  console.log('📋 Args:', process.argv);
  console.log('🔗 URL:', import.meta.url);

  // Adicionar handlers para capturar erros
  process.on('uncaughtException', (error) => {
    console.error('💥 Uncaught Exception:', error);
    process.exit(1);
  });

  process.on('unhandledRejection', (reason, promise) => {
    console.error('💥 Unhandled Rejection at:', promise, 'reason:', reason);
    process.exit(1);
  });

  seedSingleElementTests()
    .then((savedEvents) => {
      console.log(`\n✅ Seed de elementos únicos concluída! ${savedEvents.length} eventos criados.`);
      console.log('🔄 Fechando conexão...');
      process.exit(0);
    })
    .catch((error) => {
      console.error('❌ Erro na seed:', error);
      console.error('Stack trace:', error.stack);
      process.exit(1);
    });
}
