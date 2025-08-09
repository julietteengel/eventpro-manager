import { Product } from '../../models/Product.js';
export const productMutations = {
    // Create a new product
    createProduct: async (_, { input }) => {
        try {
            if (!input) {
                throw new Error('Product input is required');
            }
            const product = new Product(input);
            return await product.save();
        }
        catch (error) {
            throw new Error(`Error creating product: ${error.message}`);
        }
    },
    // Update a product
    updateProduct: async (_, { id, input }) => {
        try {
            if (!id) {
                throw new Error('Product ID is required');
            }
            if (!input) {
                throw new Error('Product input is required');
            }
            return await Product.findByIdAndUpdate(id, input, { new: true });
        }
        catch (error) {
            throw new Error(`Error updating product: ${error.message}`);
        }
    },
    // Delete a product
    deleteProduct: async (_, { id }) => {
        try {
            if (!id) {
                throw new Error('Product ID is required');
            }
            const result = await Product.findByIdAndDelete(id);
            return !!result;
        }
        catch (error) {
            throw new Error(`Error deleting product: ${error.message}`);
        }
    }
};
//# sourceMappingURL=productMutations.js.map