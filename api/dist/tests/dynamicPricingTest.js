import { calculateDynamicPrice, calculateFinalPrice, hasDynamicPricing } from '../sdk/calculateDynamicPrice.js';
import { Product } from '../models/Product.js';
import connectDB from '../config/database.js';
import mongoose from 'mongoose';
/**
 * Teste da função calculateDynamicPrice usando produtos reais do banco de dados
 */
export async function testDynamicPricingWithDatabase() {
    try {
        // Conectar ao banco de dados
        await connectDB();
        console.log('✅ Conectado ao banco de dados');
        // Buscar todos os produtos do banco
        const products = await Product.find({});
        console.log(`📦 Encontrados ${products.length} produtos no banco`);
        if (products.length === 0) {
            console.log('❌ Nenhum produto encontrado. Execute o seed primeiro.');
            return;
        }
        // Testar com diferentes produtos
        for (let i = 0; i < Math.min(products.length, 3); i++) {
            const product = products[i];
            console.log(`\n🧪 Testando produto: ${product.name}`);
            await testProductScenarios(product.toObject());
        }
        // Fechar conexão
        await mongoose.connection.close();
        console.log('\n✅ Teste concluído e conexão fechada');
    }
    catch (error) {
        console.error('❌ Erro no teste:', error);
        if (mongoose.connection.readyState === 1) {
            await mongoose.connection.close();
        }
    }
}
/**
 * Testa diferentes cenários de pricing para um produto
 */
async function testProductScenarios(product) {
    console.log(`\n=== TESTE: ${product.name} ===`);
    console.log(`Preço Base: R$ ${product.base_price.toFixed(2)}`);
    // Verificar se tem pricing dinâmico
    const hasDynamic = hasDynamicPricing(product);
    console.log(`Tem Pricing Dinâmico: ${hasDynamic ? '✅ Sim' : '❌ Não'}`);
    if (!hasDynamic) {
        console.log('⏭️ Pulando produto sem pricing dinâmico');
        return;
    }
    // Cenário 1: Dia normal da semana
    console.log('\n--- Cenário 1: Dia Normal (Terça-feira) ---');
    const normalDay = await testScenario(product, {
        reservationDate: new Date('2025-08-12T15:00:00'), // Terça-feira à tarde
        description: 'Dia normal da semana'
    });
    // Cenário 2: Final de semana (Sábado de manhã - possível peak hours)
    console.log('\n--- Cenário 2: Sábado de Manhã (Peak Hours) ---');
    const weekendMorning = await testScenario(product, {
        reservationDate: new Date('2025-08-16T10:00:00'), // Sábado de manhã
        description: 'Final de semana - possível peak hours'
    });
    // Cenário 3: Feriado
    console.log('\n--- Cenário 3: Feriado (Natal) ---');
    const holiday = await testScenario(product, {
        reservationDate: new Date('2025-12-25T14:00:00'), // Natal
        description: 'Feriado nacional'
    });
    // Cenário 4: Verão com clima bom
    console.log('\n--- Cenário 4: Verão com Clima Perfeito ---');
    const summerGoodWeather = await testScenario(product, {
        reservationDate: new Date('2025-01-15T16:00:00'), // Verão no Brasil
        weatherData: {
            today: {
                datetime: '2025-01-15T12:00:00',
                timestamp: Date.now(),
                temperature: 28,
                feels_like: 30,
                humidity: 60,
                pressure: 1015,
                description: 'Clear sky',
                main: 'Clear',
                wind_speed: 5,
                wind_direction: 180,
                clouds: 0,
                visibility: 10000,
                precipitation_probability: 0
            },
            yesterday: {
                datetime: '2025-01-14T12:00:00',
                timestamp: Date.now() - 86400000,
                temperature: 26,
                feels_like: 28,
                humidity: 65,
                pressure: 1013,
                description: 'Clear sky',
                main: 'Clear',
                wind_speed: 3,
                wind_direction: 200,
                clouds: 5,
                visibility: 10000,
                precipitation_probability: 0
            }
        },
        description: 'Verão com clima perfeito'
    });
    // Cenário 5: Alta demanda
    console.log('\n--- Cenário 5: Alta Demanda ---');
    const highDemand = await testScenario(product, {
        reservationDate: new Date('2025-08-20T19:00:00'),
        ticketsSold: 80,
        totalCapacity: 100,
        salesExpectationBreakpoints: [
            {
                untilDate: new Date('2025-08-18'),
                expectedPercent: 60,
                action: {
                    type: 'increase',
                    value: 15,
                    type_unit: '%'
                }
            }
        ],
        description: 'Alta demanda - 80% vendido'
    });
    // Resumo comparativo
    console.log('\n📊 RESUMO COMPARATIVO:');
    console.log(`Normal:           R$ ${normalDay.finalPrice.toFixed(2)} (${normalDay.changePercent})`);
    console.log(`Weekend:          R$ ${weekendMorning.finalPrice.toFixed(2)} (${weekendMorning.changePercent})`);
    console.log(`Feriado:          R$ ${holiday.finalPrice.toFixed(2)} (${holiday.changePercent})`);
    console.log(`Verão/Clima:      R$ ${summerGoodWeather.finalPrice.toFixed(2)} (${summerGoodWeather.changePercent})`);
    console.log(`Alta Demanda:     R$ ${highDemand.finalPrice.toFixed(2)} (${highDemand.changePercent})`);
}
/**
 * Testa um cenário específico de pricing
 */
async function testScenario(product, scenario) {
    const params = {
        product,
        reservationDate: scenario.reservationDate,
        currentDate: new Date(),
        location: { country: 'BR', state: 'SP' },
        userGender: 'female',
        weatherData: scenario.weatherData,
        ticketsSold: scenario.ticketsSold,
        totalCapacity: scenario.totalCapacity,
        salesExpectationBreakpoints: scenario.salesExpectationBreakpoints
    };
    const result = calculateDynamicPrice(params);
    const changePercent = (((result.finalPrice - result.originalPrice) / result.originalPrice) * 100);
    const changeSign = changePercent > 0 ? '+' : '';
    const changeString = `${changeSign}${changePercent.toFixed(1)}%`;
    console.log(`${scenario.description}:`);
    console.log(`  Preço Final: R$ ${result.finalPrice.toFixed(2)} (${changeString})`);
    // Mostrar multiplicadores aplicados
    const multipliers = Object.entries(result.appliedMultipliers)
        .filter(([_, value]) => value !== undefined)
        .map(([key, value]) => {
        const mult = ((value - 1) * 100).toFixed(1);
        const sign = value > 1 ? '+' : '';
        return `${key}: ${sign}${mult}%`;
    });
    if (multipliers.length > 0) {
        console.log(`  Multiplicadores: ${multipliers.join(', ')}`);
    }
    else {
        console.log(`  Multiplicadores: Nenhum aplicado`);
    }
    return {
        ...result,
        changePercent: changeString
    };
}
/**
 * Teste específico para um produto por nome
 */
export async function testSpecificProduct(productName) {
    try {
        await connectDB();
        const product = await Product.findOne({ name: new RegExp(productName, 'i') });
        if (!product) {
            console.log(`❌ Produto "${productName}" não encontrado`);
            return;
        }
        console.log(`🎯 Testando produto específico: ${product.name}`);
        await testProductScenarios(product.toObject());
        await mongoose.connection.close();
    }
    catch (error) {
        console.error('❌ Erro:', error);
        if (mongoose.connection.readyState === 1) {
            await mongoose.connection.close();
        }
    }
}
/**
 * Teste de performance - calcular preços para muitos produtos
 */
export async function performanceTest() {
    try {
        await connectDB();
        const products = await Product.find({});
        const testDate = new Date('2025-08-16T10:00:00');
        console.log(`⚡ Teste de Performance: ${products.length} produtos`);
        const startTime = Date.now();
        let totalCalculations = 0;
        for (const product of products) {
            if (hasDynamicPricing(product.toObject())) {
                const finalPrice = calculateFinalPrice({
                    product: product.toObject(),
                    reservationDate: testDate,
                    location: { country: 'BR' }
                });
                totalCalculations++;
            }
        }
        const endTime = Date.now();
        const duration = endTime - startTime;
        console.log(`✅ ${totalCalculations} cálculos realizados em ${duration}ms`);
        console.log(`📈 Média: ${(duration / totalCalculations).toFixed(2)}ms por cálculo`);
        await mongoose.connection.close();
    }
    catch (error) {
        console.error('❌ Erro no teste de performance:', error);
        if (mongoose.connection.readyState === 1) {
            await mongoose.connection.close();
        }
    }
}
// Executar teste se chamado diretamente
if (import.meta.url === `file://${process.argv[1]}`) {
    console.log('🚀 Iniciando testes de Dynamic Pricing...\n');
    testDynamicPricingWithDatabase();
}
//# sourceMappingURL=dynamicPricingTest.js.map