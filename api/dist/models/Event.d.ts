import mongoose from 'mongoose';
import { IEvent } from '../interfaces/IEvent.js';
export declare const Event: mongoose.Model<IEvent, {}, {}, {}, mongoose.Document<unknown, {}, IEvent, {}, {}> & IEvent & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, any>;
