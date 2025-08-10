import { Product } from '../models/Product.js';
import connectDB from '../config/database.js';
import { dynamicPriceQueries } from '../resolvers/queries/dynamicPriceQueries.js';

const testDynamicPrice = async () => {
  try {
    console.log('🔗 Conectando à base de dados...');
    await connectDB();
    console.log('✅ Conectado com sucesso');

    // Get first product
    const product = await Product.findOne({});
    if (!product) {
      console.log('❌ Nenhum produto encontrado');
      return;
    }

    console.log(`🧪 Testando com produto: ${product.name} (ID: ${product.id})`);

    // Test calculateDynamicPriceMock
    console.log('\n🔬 Testando calculateDynamicPriceMock...');
    const mockResult = await dynamicPriceQueries.calculateDynamicPriceMock(null, {
      productId: product.id
    });

    console.log('✅ Resultado mock:', {
      originalPrice: mockResult.originalPrice,
      finalPrice: mockResult.finalPrice,
      totalAdjustmentPercent: mockResult.totalAdjustmentPercent
    });

    // Test calculateDynamicPrice with minimal input
    console.log('\n🔬 Testando calculateDynamicPrice...');
    const input = {
      productId: product.id
    };

    const result = await dynamicPriceQueries.calculateDynamicPrice(null, { input });

    console.log('✅ Resultado completo:', {
      originalPrice: result.originalPrice,
      finalPrice: result.finalPrice,
      totalAdjustmentPercent: result.totalAdjustmentPercent
    });

    process.exit(0);
  } catch (error) {
    console.error('❌ Erro no teste:', error);
    process.exit(1);
  }
};

testDynamicPrice();
