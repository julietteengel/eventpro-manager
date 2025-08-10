import { Product } from '../models/Product.js';
import connectDB from '../config/database.js';

const checkProducts = async () => {
  try {
    console.log('🔗 Conectando à base de dados...');
    await connectDB();
    console.log('✅ Conectado com sucesso');

    const products = await Product.find({}).select('_id name').limit(10);
    console.log(`📊 Total de produtos: ${products.length}`);

    if (products.length > 0) {
      console.log('📋 Produtos disponíveis:');
      products.forEach(product => {
        console.log(`  - ID: ${product._id} | Nome: ${product.name}`);
      });
    } else {
      console.log('❌ Nenhum produto encontrado na base de dados');
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Erro:', error);
    process.exit(1);
  }
};

checkProducts();
