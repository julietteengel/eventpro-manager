import mongoose, { Document } from 'mongoose';
export interface IUser {
    name: string;
    email: string;
    age: number;
}
export interface UserDocument extends IUser, Document {
    createdAt: Date;
    updatedAt: Date;
}
export declare const User: mongoose.Model<UserDocument, {}, {}, {}, mongoose.Document<unknown, {}, UserDocument, {}, {}> & UserDocument & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
