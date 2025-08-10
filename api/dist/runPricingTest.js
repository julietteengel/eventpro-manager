import { testDynamicPricingWithDatabase, testSpecificProduct, performanceTest } from './tests/dynamicPricingTest.js';
// Script para executar os testes de dynamic pricing
const command = process.argv[2];
const productName = process.argv[3];
switch (command) {
    case 'all':
        console.log('🚀 Executando testes completos...\n');
        await testDynamicPricingWithDatabase();
        break;
    case 'product':
        if (!productName) {
            console.log('❌ Forneça o nome do produto. Exemplo: npm run test:pricing product "Beach Tennis"');
            process.exit(1);
        }
        console.log(`🎯 Testando produto: ${productName}\n`);
        await testSpecificProduct(productName);
        break;
    case 'performance':
        console.log('⚡ Executando teste de performance...\n');
        await performanceTest();
        break;
    default:
        console.log('📋 Comandos disponíveis:');
        console.log('  npm run test:pricing all        - Testa todos os produtos');
        console.log('  npm run test:pricing product "Nome" - Testa produto específico');
        console.log('  npm run test:pricing performance - Teste de performance');
        console.log('\nExemplos:');
        console.log('  npm run test:pricing all');
        console.log('  npm run test:pricing product "Beach Tennis"');
        console.log('  npm run test:pricing product "Padel"');
        console.log('  npm run test:pricing performance');
        break;
}
//# sourceMappingURL=runPricingTest.js.map