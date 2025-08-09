import { Document } from 'mongoose';
export interface IUser {
    name: string;
    email: string;
    age: number;
}
export interface UserDocument extends IUser, Document {
    createdAt: Date;
    updatedAt: Date;
}
