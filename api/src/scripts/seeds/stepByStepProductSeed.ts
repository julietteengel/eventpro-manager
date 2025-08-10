import mongoose from 'mongoose';
import { Product } from '../../models/Product.js';
import connectDB from '../../config/database.js';

const products = [
  // 1. Produto focado apenas em WEATHER
  {
    name: 'Weather Only - Beach Volleyball Court',
    description: 'Quadra de vôlei de praia - preço ajustado apenas pelo clima',
    base_price: 50.00,
    current_price: 50.00,
    stock: 8,
    price_options: {
      increase_amount: 10,
      increase_type: '%'
    },
    price_setting: {
      weather: {
        type: 'increase',
        value: 30,
        type_unit: '%'
      }
    }
  },

  // 2. Produto focado apenas em DEMAND
  {
    name: 'Demand Only - Tennis Court',
    description: 'Quadra de tênis - preço ajustado apenas pela demanda',
    base_price: 40.00,
    current_price: 40.00,
    stock: 12,
    price_options: {
      increase_amount: 5,
      increase_type: 'UNIT'
    },
    price_setting: {
      demand: {
        type: 'increase',
        value: 25,
        type_unit: '%'
      }
    }
  },

  // 3. Produto focado apenas em HOLIDAYS
  {
    name: 'Holidays Only - Party Hall',
    description: 'Salão de festas - preço ajustado apenas em feriados',
    base_price: 120.00,
    current_price: 120.00,
    stock: 3,
    price_options: {
      increase_amount: 20,
      increase_type: '%'
    },
    price_setting: {
      holidays: {
        type: 'increase',
        value: 50,
        type_unit: '%'
      }
    }
  },

  // 4. Produto focado apenas em GENDER
  {
    name: 'Gender Only - Spa Session',
    description: 'Sessão de spa - preço ajustado por gênero',
    base_price: 80.00,
    current_price: 80.00,
    stock: 20,
    price_options: {
      increase_amount: 15,
      increase_type: '%'
    },
    price_setting: {
      gender: {
        type: 'decrease',
        value: 15,
        type_unit: '%'
      }
    }
  },

  // 5. Produto focado apenas em PEAK HOURS
  {
    name: 'Peak Hours Only - Basketball Court',
    description: 'Quadra de basquete - preço ajustado em horários de pico',
    base_price: 35.00,
    current_price: 35.00,
    stock: 6,
    price_options: {
      increase_amount: 8,
      increase_type: 'UNIT'
    },
    price_setting: {
      is_peak_hours_enabled: true,
      peak_hours: {
        type: 'increase',
        value: 40,
        type_unit: '%',
        peak_days: [
          {
            day: 'saturday',
            hours: [
              { start: '18:00', end: '22:00' }
            ]
          },
          {
            day: 'sunday',
            hours: [
              { start: '18:00', end: '22:00' }
            ]
          }
        ],
        peak_hours: {
          start: '18:00',
          end: '22:00'
        }
      }
    }
  },

  // 6. Produto focado apenas em TIME CONFIG
  {
    name: 'Time Config Only - Swimming Pool',
    description: 'Piscina - preço ajustado por configuração de tempo',
    base_price: 30.00,
    current_price: 30.00,
    stock: 15,
    price_options: {
      increase_amount: 12,
      increase_type: '%'
    },
    price_setting: {
      is_time_enabled: true,
      time_config: {
        type: 'increase',
        value: 25,
        type_unit: '%',
        peak_days: [
          {
            day: 'friday',
            hours: [
              { start: '20:00', end: '23:00' }
            ]
          },
          {
            day: 'saturday',
            hours: [
              { start: '14:00', end: '18:00' }
            ]
          }
        ],
        peak_hours: {
          start: '14:00',
          end: '23:00'
        }
      }
    }
  },

  // 7. Produto focado apenas em SEASON
  {
    name: 'Season Only - Outdoor Yoga Class',
    description: 'Aula de yoga ao ar livre - preço ajustado por estação',
    base_price: 25.00,
    current_price: 25.00,
    stock: 25,
    price_options: {
      increase_amount: 5,
      increase_type: 'UNIT'
    },
    price_setting: {
      is_season_enabled: true,
      season_config: {
        type: 'increase',
        value: 35,
        type_unit: '%',
        seasons: ['spring', 'summer']
      }
    }
  }
];

async function seedProducts() {
  try {
    console.log('🔗 Conectando ao banco de dados...');
    await connectDB();

    console.log('🗑️ Limpando produtos existentes...');
    await Product.deleteMany({});

    console.log('🌱 Inserindo produtos um por vez...\n');

    for (let i = 0; i < products.length; i++) {
      const productData = products[i];

      console.log(`📦 Inserindo produto ${i + 1}/7: ${productData.name}`);
      console.log(`   💰 Preço base: R$${productData.base_price}`);
      console.log(`   📊 Estoque: ${productData.stock} unidades`);

      // Identifica qual pricing setting está ativo
      const activePricingSettings = [];
      if (productData.price_setting.weather && productData.price_setting.weather.value > 0) {
        activePricingSettings.push(`Weather: ${productData.price_setting.weather.type} ${productData.price_setting.weather.value}%`);
      }
      if (productData.price_setting.demand && productData.price_setting.demand.value > 0) {
        activePricingSettings.push(`Demand: ${productData.price_setting.demand.type} ${productData.price_setting.demand.value}%`);
      }
      if (productData.price_setting.holidays && productData.price_setting.holidays.value > 0) {
        activePricingSettings.push(`Holidays: ${productData.price_setting.holidays.type} ${productData.price_setting.holidays.value}%`);
      }
      if (productData.price_setting.gender && productData.price_setting.gender.value > 0) {
        activePricingSettings.push(`Gender: ${productData.price_setting.gender.type} ${productData.price_setting.gender.value}%`);
      }
      if (productData.price_setting.is_peak_hours_enabled && productData.price_setting.peak_hours) {
        activePricingSettings.push(`Peak Hours: ${productData.price_setting.peak_hours.type} ${productData.price_setting.peak_hours.value}%`);
      }
      if (productData.price_setting.is_time_enabled && productData.price_setting.time_config) {
        activePricingSettings.push(`Time Config: ${productData.price_setting.time_config.type} ${productData.price_setting.time_config.value}%`);
      }
      if (productData.price_setting.is_season_enabled && productData.price_setting.season_config) {
        activePricingSettings.push(`Season: ${productData.price_setting.season_config.type} ${productData.price_setting.season_config.value}%`);
      }

      console.log(`   ⚙️ Configuração ativa: ${activePricingSettings.join(', ')}`);

      const product = new Product(productData);
      const savedProduct = await product.save();

      console.log(`   ✅ Produto inserido com ID: ${savedProduct._id}`);
      console.log('   ─────────────────────────────────────\n');

      // Aguarda 500ms antes do próximo produto para facilitar visualização
      await new Promise(resolve => setTimeout(resolve, 500));
    }

    console.log('🎉 Todos os produtos foram inseridos com sucesso!');
    console.log(`📈 Total de produtos criados: ${products.length}`);
    console.log('\n📋 Resumo dos produtos:');

    const allProducts = await Product.find({}).select('name base_price price_setting');
    allProducts.forEach((product, index) => {
      console.log(`${index + 1}. ${product.name} - R$${product.base_price}`);
    });

  } catch (error) {
    console.error('❌ Erro ao inserir produtos:', error);
  } finally {
    console.log('\n🔌 Desconectando do banco de dados...');
    await mongoose.connection.close();
    console.log('✅ Processo finalizado!');
  }
}

// Executa o seed
seedProducts();
