import { ProductDocument } from '../../interfaces/IProduct.js';
import { ProductResolverArgs } from '../types/resolverTypes.js';
export declare const productMutations: {
    createProduct: (_: any, { input }: ProductResolverArgs) => Promise<ProductDocument>;
    updateProduct: (_: any, { id, input }: ProductResolverArgs) => Promise<ProductDocument | null>;
    deleteProduct: (_: any, { id }: ProductResolverArgs) => Promise<boolean>;
};
