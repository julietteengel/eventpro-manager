import { UserConfigurationDocument } from '../../interfaces/IUserConfiguration.js';
import { UserConfigurationResolverArgs } from '../types/resolverTypes.js';
export declare const userConfigurationQueries: {
    userConfigurations: () => Promise<UserConfigurationDocument[]>;
    userConfiguration: (_: any, { id }: UserConfigurationResolverArgs) => Promise<UserConfigurationDocument | null>;
    userConfigurationByUserId: (_: any, { user_id }: UserConfigurationResolverArgs) => Promise<UserConfigurationDocument | null>;
};
