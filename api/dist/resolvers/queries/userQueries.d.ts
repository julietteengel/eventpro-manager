import { UserDocument } from '../../interfaces/IUser.js';
import { UserResolverArgs } from '../types/resolverTypes.js';
export declare const userQueries: {
    users: () => Promise<UserDocument[]>;
    user: (_: any, { id }: UserResolverArgs) => Promise<UserDocument | null>;
};
