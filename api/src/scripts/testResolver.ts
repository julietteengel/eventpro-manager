import { Event } from '../models/Event.js';
import { dynamicPriceQueries } from '../resolvers/queries/dynamicPriceQueries.js';
import connectDB from '../config/database.js';

/**
 * Teste do resolver de preço dinâmico
 */

async function testResolver() {
  try {
    console.log('🔗 Conectando ao banco...');
    await connectDB();
    console.log('✅ Conectado!');

    // Buscar um evento de teste
    console.log('\n🔍 Buscando evento de teste...');
    const testEvent = await Event.findOne({
      name: { $regex: /Teste Weather/ }
    });

    if (!testEvent) {
      console.error('❌ Evento de teste não encontrado. Execute primeiro o seed.');
      process.exit(1);
    }

    console.log('✅ Evento encontrado:', testEvent.name);
    console.log('ID:', testEvent._id);

    // Teste básico do resolver
    console.log('\n🧪 Testando resolver...');
    
    const input = {
      eventId: String(testEvent._id),
      reservationDate: '2024-12-25T20:00:00Z',
      currentDate: new Date().toISOString(),
      location: {
        city: 'São Paulo',
        state: 'SP',
        country: 'BR'
      }
    };

    console.log('📝 Input para resolver:', input);

    const result = await dynamicPriceQueries.calculateDynamicPrice(null, { input });
    
    console.log('\n✅ Resultado do resolver:');
    console.log('- Preço original:', result.originalPrice);
    console.log('- Preço final:', result.finalPrice);
    console.log('- Ajuste total:', result.totalAdjustmentValue);

    console.log('\n🎉 Teste do resolver passou!');
    process.exit(0);

  } catch (error) {
    console.error('💥 Erro no teste:', error);
    
    // Debug do erro
    console.log('\n🔍 Debug do erro:');
    console.log('- Tipo:', typeof error);
    console.log('- Constructor:', error?.constructor?.name);
    console.log('- É Error?', error instanceof Error);
    console.log('- Prototype:', Object.getPrototypeOf(error));
    
    if (error instanceof Error) {
      console.log('- Message:', error.message);
      console.log('- Stack:', error.stack);
    } else {
      console.log('- Valor direto:', error);
      console.log('- String:', String(error));
    }
    
    process.exit(1);
  }
}

// Handlers
process.on('uncaughtException', (error) => {
  console.error('💥 Uncaught Exception:', typeof error, error);
  process.exit(1);
});

process.on('unhandledRejection', (reason) => {
  console.error('💥 Unhandled Rejection:', typeof reason, reason);
  process.exit(1);
});

testResolver();
