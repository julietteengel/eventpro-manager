import { ProductDocument } from '../../interfaces/IProduct.js';
import { ProductResolverArgs } from '../types/resolverTypes.js';
export declare const productQueries: {
    products: () => Promise<ProductDocument[]>;
    product: (_: any, { id }: ProductResolverArgs) => Promise<ProductDocument | null>;
};
