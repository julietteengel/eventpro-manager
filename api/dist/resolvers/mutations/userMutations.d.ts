import { UserDocument } from '../../interfaces/IUser.js';
import { UserResolverArgs } from '../types/resolverTypes.js';
export declare const userMutations: {
    createUser: (_: any, { input }: UserResolverArgs) => Promise<UserDocument>;
    updateUser: (_: any, { id, input }: UserResolverArgs) => Promise<UserDocument | null>;
    deleteUser: (_: any, { id }: UserResolverArgs) => Promise<boolean>;
};
