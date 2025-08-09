import mongoose from 'mongoose';
import { UserConfigurationDocument } from '../interfaces/IUserConfiguration.js';
export declare const UserConfiguration: mongoose.Model<UserConfigurationDocument, {}, {}, {}, mongoose.Document<unknown, {}, UserConfigurationDocument, {}, {}> & UserConfigurationDocument & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
