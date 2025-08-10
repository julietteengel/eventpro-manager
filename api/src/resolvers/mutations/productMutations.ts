import { Product } from '../../models/Product.js';
import { ProductDocument } from '../../interfaces/IProduct.js';
import { ProductResolverArgs } from '../types/resolverTypes.js';

export const productMutations = {
  // Create a new product
  createProduct: async (_: any, { input }: ProductResolverArgs): Promise<ProductDocument> => {
    try {
      if (!input) {
        throw new Error('Product input is required');
      }
      const product = new Product(input);
      return await product.save();
    } catch (error: any) {
      throw new Error(`Error creating product: ${error.message}`);
    }
  },

  // Update a product
  updateProduct: async (_: any, { id, input }: ProductResolverArgs): Promise<ProductDocument | null> => {
    try {
      if (!id) {
        throw new Error('Product ID is required');
      }
      if (!input) {
        throw new Error('Product input is required');
      }
      return await Product.findByIdAndUpdate(id, input, { new: true });
    } catch (error: any) {
      throw new Error(`Error updating product: ${error.message}`);
    }
  },

  // Delete a product
  deleteProduct: async (_: any, { id }: ProductResolverArgs): Promise<boolean> => {
    try {
      if (!id) {
        throw new Error('Product ID is required');
      }
      const result = await Product.findByIdAndDelete(id);
      return !!result;
    } catch (error: any) {
      throw new Error(`Error deleting product: ${error.message}`);
    }
  }
};
