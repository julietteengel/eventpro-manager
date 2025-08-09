import { UserDocument } from '../models/User.js';
import { CreateUserInput, UpdateUserInput } from '../types/index.js';
interface ResolverArgs {
    id?: string;
    input?: CreateUserInput | UpdateUserInput;
}
export declare const resolvers: {
    Query: {
        users: () => Promise<UserDocument[]>;
        user: (parent: any, args: ResolverArgs) => Promise<UserDocument | null>;
    };
    Mutation: {
        createUser: (parent: any, args: {
            input: CreateUserInput;
        }) => Promise<UserDocument>;
        updateUser: (parent: any, args: {
            id: string;
            input: UpdateUserInput;
        }) => Promise<UserDocument | null>;
        deleteUser: (parent: any, args: {
            id: string;
        }) => Promise<boolean>;
    };
};
export {};
