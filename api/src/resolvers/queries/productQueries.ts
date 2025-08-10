import { Product } from '../../models/Product.js';
import { ProductDocument } from '../../interfaces/IProduct.js';
import { ProductResolverArgs } from '../types/resolverTypes.js';

export const productQueries = {
  // Get all products
  products: async (): Promise<ProductDocument[]> => {
    try {
      return await Product.find().sort({ createdAt: -1 });
    } catch (error: any) {
      throw new Error(`Error fetching products: ${error.message}`);
    }
  },

  // Get a product by ID
  product: async (_: any, { id }: ProductResolverArgs): Promise<ProductDocument | null> => {
    try {
      if (!id) {
        throw new Error('Product ID is required');
      }
      return await Product.findById(id);
    } catch (error: any) {
      throw new Error(`Error fetching product: ${error.message}`);
    }
  }
};
