import { calculateDynamicPrice } from '../sdk/calculateDynamicPrice.js';
import { Product } from '../models/Product.js';
import connectDB from '../config/database.js';
async function testDetailedPricing() {
    try {
        console.log('🔄 Conectando ao banco de dados...');
        await connectDB();
        console.log('📦 Buscando produto do banco...');
        const product = await Product.findOne().lean();
        if (!product) {
            console.log('❌ Nenhum produto encontrado no banco');
            return;
        }
        console.log(`✅ Produto encontrado: ${product.name || 'Produto sem nome'}`);
        console.log(`💰 Preço base: R$ ${product.base_price}`);
        // Dados de exemplo para teste
        const params = {
            product,
            reservationDate: new Date('2024-12-25'), // Natal (feriado)
            currentDate: new Date('2024-12-20'),
            weatherData: {
                today: {
                    main: 'Rain',
                    description: 'Heavy rain',
                    temperature: 15,
                    feels_like: 12,
                    wind_speed: 10,
                    humidity: 85,
                    datetime: new Date().toISOString(),
                    timestamp: Date.now(),
                    pressure: 1013,
                    wind_direction: 270,
                    visibility: 5000,
                    clouds: 90,
                    precipitation_probability: 80,
                    rain_1h: 5
                },
                yesterday: {
                    main: 'Clear',
                    description: 'Clear sky',
                    temperature: 25,
                    feels_like: 24,
                    wind_speed: 3,
                    humidity: 60,
                    datetime: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
                    timestamp: Date.now() - 24 * 60 * 60 * 1000,
                    pressure: 1015,
                    wind_direction: 90,
                    visibility: 10000,
                    clouds: 10,
                    precipitation_probability: 5
                }
            },
            ticketsSold: 45,
            totalCapacity: 100,
            salesExpectationBreakpoints: [
                {
                    untilDate: new Date('2024-12-20'),
                    expectedPercent: 60,
                    action: {
                        type: 'decrease',
                        value: 15,
                        type_unit: '%'
                    }
                }
            ],
            location: { country: 'BR', state: 'SP' },
            userGender: 'female'
        };
        console.log('\n🧮 Calculando preço dinâmico detalhado...\n');
        const result = calculateDynamicPrice(params);
        console.log('📊 RESULTADO DETALHADO DO CÁLCULO DE PREÇO:');
        console.log('='.repeat(60));
        console.log(`\n💰 PREÇOS:`);
        console.log(`   Preço Original: R$ ${result.originalPrice.toFixed(2)}`);
        console.log(`   Preço Final: R$ ${result.finalPrice.toFixed(2)}`);
        console.log(`   Ajuste Total: R$ ${result.totalAdjustmentValue.toFixed(2)} (${result.totalAdjustmentPercent.toFixed(2)}%)`);
        console.log(`\n📈 MULTIPLICADORES APLICADOS:`);
        Object.entries(result.appliedMultipliers).forEach(([key, value]) => {
            if (value !== undefined) {
                const percent = ((value - 1) * 100).toFixed(2);
                const signal = value > 1 ? '+' : '';
                console.log(`   ${key}: ${value.toFixed(4)}x (${signal}${percent}%)`);
            }
        });
        console.log(`\n🔍 DETALHES DOS AJUSTES:`);
        Object.entries(result.adjustmentDetails).forEach(([key, details]) => {
            if (details && details.wasAdjusted) {
                console.log(`\n   ${key.toUpperCase()}:`);
                console.log(`     Base: R$ ${details.basePrice.toFixed(2)}`);
                console.log(`     Ajustado: R$ ${details.adjustedPrice.toFixed(2)}`);
                console.log(`     Diferença: R$ ${details.adjustmentValue.toFixed(2)} (${details.adjustmentPercent.toFixed(2)}%)`);
                console.log(`     Tipo: ${details.adjustmentType}`);
                console.log(`     Multiplicador: ${details.multiplier.toFixed(4)}x`);
            }
        });
        console.log(`\n📋 BREAKDOWN SEQUENCIAL:`);
        Object.entries(result.breakdown).forEach(([stage, price]) => {
            if (price !== undefined) {
                console.log(`   ${stage}: R$ ${price.toFixed(2)}`);
            }
        });
        console.log('\n' + '='.repeat(60));
        console.log('✅ Teste concluído com sucesso!');
    }
    catch (error) {
        console.error('❌ Erro durante o teste:', error);
    }
    finally {
        process.exit(0);
    }
}
testDetailedPricing();
//# sourceMappingURL=detailedPricingExample.js.map