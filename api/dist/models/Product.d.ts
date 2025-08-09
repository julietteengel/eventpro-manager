import mongoose from 'mongoose';
import { ProductDocument } from '../interfaces/IProduct.js';
export declare const Product: mongoose.Model<ProductDocument, {}, {}, {}, mongoose.Document<unknown, {}, ProductDocument, {}, {}> & ProductDocument & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
