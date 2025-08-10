import { Product } from '../../models/Product.js';
import connectDB from '../../config/database.js';

const testProduct = {
  name: 'Test Product',
  description: 'A simple test product',
  base_price: 25.00,
  current_price: 25.00,
  max_price: 50.00,
  min_price: 15.00,
  product_event_date: new Date('2025-09-15T10:00:00Z'),
  stock: 10
};

const seedTest = async () => {
  try {
    console.log('Connecting to database...');
    await connectDB();
    console.log('Connected successfully');

    console.log('Creating test product...');
    const result = await Product.create(testProduct);
    console.log('Product created:', result);

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

seedTest();
