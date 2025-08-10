import { Product } from '../../models/Product.js';
export const productQueries = {
    // Get all products
    products: async () => {
        try {
            return await Product.find().sort({ createdAt: -1 });
        }
        catch (error) {
            throw new Error(`Error fetching products: ${error.message}`);
        }
    },
    // Get a product by ID
    product: async (_, { id }) => {
        try {
            if (!id) {
                throw new Error('Product ID is required');
            }
            return await Product.findById(id);
        }
        catch (error) {
            throw new Error(`Error fetching product: ${error.message}`);
        }
    }
};
//# sourceMappingURL=productQueries.js.map