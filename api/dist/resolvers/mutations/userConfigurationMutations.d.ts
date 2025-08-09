import { UserConfigurationDocument } from '../../interfaces/IUserConfiguration.js';
import { UserConfigurationResolverArgs } from '../types/resolverTypes.js';
export declare const userConfigurationMutations: {
    createUserConfiguration: (_: any, { input }: UserConfigurationResolverArgs) => Promise<UserConfigurationDocument>;
    updateUserConfiguration: (_: any, { id, input }: UserConfigurationResolverArgs) => Promise<UserConfigurationDocument | null>;
    deleteUserConfiguration: (_: any, { id }: UserConfigurationResolverArgs) => Promise<boolean>;
};
