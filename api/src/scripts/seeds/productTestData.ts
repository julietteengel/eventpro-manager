import { Product } from '../../models/Product.js';
import connectDB from '../../config/database.js';

/**
 * Seed para criar produtos de teste
 */

async function createProductTestData() {
  try {
    await connectDB();
    console.log('🔗 Conectado ao banco para criar produtos de teste...\n');

    // Deletar produtos de teste anteriores
    const deleteResult = await Product.deleteMany({
      name: { $regex: /Teste (Weather|Demand|Holiday|Season|Peak|Gender)/ }
    });
    console.log(`🗑️ Deletados ${deleteResult.deletedCount} produtos de teste anteriores`);

    // Produto focado APENAS no ajuste meteorológico
    const weatherOnlyProduct = {
      name: 'Produto Meteorológico - Teste Weather',
      description: 'Produto específico para testar APENAS o ajuste meteorológico',
      base_price: 100.00,
      current_price: 100.00,
      stock: 350,
      price_setting: {
        weather: {
          type: 'increase',
          value: 25, // 25% de aumento quando chuva
          type_unit: '%'
        }
      }
    };

    // Produto focado APENAS no ajuste de demanda
    const demandOnlyProduct = {
      name: 'Produto Demanda - Teste Demand',
      description: 'Produto específico para testar APENAS o ajuste de demanda',
      base_price: 80.00,
      current_price: 80.00,
      stock: 250, // 25% restante = alta demanda
      price_setting: {
        demand: {
          type: 'increase',
          value: 40, // 40% de aumento por alta demanda
          type_unit: '%'
        }
      }
    };

    const testProducts = [weatherOnlyProduct, demandOnlyProduct];
    const savedProducts = [];

    for (const productData of testProducts) {
      const product = new Product(productData);
      const savedProduct = await product.save();
      savedProducts.push(savedProduct);
      console.log(`✅ Produto criado: ${savedProduct.name} (ID: ${savedProduct._id})`);
    }

    console.log(`\n🎯 === RESUMO DOS PRODUTOS DE TESTE ===`);
    console.log(`Total de produtos criados: ${savedProducts.length}`);

    process.exit(0);

  } catch (error) {
    console.error('❌ Erro ao criar produtos de teste:', error);
    process.exit(1);
  }
}

createProductTestData();
