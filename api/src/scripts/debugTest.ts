import { Product } from '../models/Product.js';
import connectDB from '../config/database.js';

/**
 * Script para depurar o problema de null prototype
 */

async function debugTest() {
  try {
    console.log('🔗 Conectando ao banco...');
    await connectDB();
    console.log('✅ Conectado!');

    // Teste 1: Criar um produto simples
    console.log('\n🧪 Teste 1: Criando produto simples...');

    const simpleProduct = {
      name: 'Produto Debug',
      description: 'Teste simples',
      base_price: 100,
      current_price: 100,
      stock: 500
    };

    console.log('📝 Dados do produto:', simpleProduct);

    const product = new Product(simpleProduct);
    console.log('🔧 Produto criado em memória');

    const savedProduct = await product.save();
    console.log('💾 Produto salvo:', savedProduct._id);

    // Teste 2: Buscar o produto
    console.log('\n🔍 Teste 2: Buscando produto...');
    const foundProduct = await Product.findById(savedProduct._id);
    console.log('✅ Produto encontrado:', foundProduct?.name);

    // Teste 3: Verificar price_setting
    console.log('\n⚙️ Teste 3: Verificando price_setting...');
    console.log('Price setting type:', typeof foundProduct?.price_setting);
    console.log('Price setting:', foundProduct?.price_setting);

    // Teste 4: Converter para objeto simples
    console.log('\n🔄 Teste 4: Convertendo para objeto simples...');
    const plainObject = foundProduct?.toObject();
    console.log('Plain object created:', !!plainObject);

    // Limpeza
    await Product.findByIdAndDelete(savedProduct._id);
    console.log('🗑️ Produto de teste removido');

    console.log('\n✅ Todos os testes passaram!');
    process.exit(0);

  } catch (error) {
    console.error('💥 Erro:', error);

    // Verificar tipo do erro
    console.log('Tipo do erro:', typeof error);
    console.log('Constructor do erro:', error?.constructor?.name);
    console.log('Prototype do erro:', Object.getPrototypeOf(error));

    if (error instanceof Error) {
      console.log('É uma instância de Error');
      console.log('Message:', error.message);
      console.log('Stack:', error.stack);
    } else {
      console.log('NÃO é uma instância de Error');
      console.log('Valor:', error);
    }

    process.exit(1);
  }
}

// Handlers de erro
process.on('uncaughtException', (error) => {
  console.error('💥 Uncaught Exception:');
  console.error('Tipo:', typeof error);
  console.error('Valor:', error);
  if (error instanceof Error) {
    console.error('Message:', error.message);
  }
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('💥 Unhandled Rejection:');
  console.error('Reason tipo:', typeof reason);
  console.error('Reason:', reason);
  console.error('Promise:', promise);
  process.exit(1);
});

debugTest();
