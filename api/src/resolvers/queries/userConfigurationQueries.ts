import { UserConfiguration } from '../../models/UserConfiguration.js';
import { UserConfigurationDocument } from '../../interfaces/IUserConfiguration.js';
import { UserConfigurationResolverArgs } from '../types/resolverTypes.js';

export const userConfigurationQueries = {
  // Get all user configurations
  userConfigurations: async (): Promise<UserConfigurationDocument[]> => {
    try {
      return await UserConfiguration.find().sort({ createdAt: -1 });
    } catch (error: any) {
      throw new Error(`Error fetching user configurations: ${error.message}`);
    }
  },

  // Get a user configuration by ID
  userConfiguration: async (_: any, { id }: UserConfigurationResolverArgs): Promise<UserConfigurationDocument | null> => {
    try {
      if (!id) {
        throw new Error('User configuration ID is required');
      }
      return await UserConfiguration.findById(id);
    } catch (error: any) {
      throw new Error(`Error fetching user configuration: ${error.message}`);
    }
  },

  // Get a user configuration by user ID
  userConfigurationByUserId: async (_: any, { user_id }: UserConfigurationResolverArgs): Promise<UserConfigurationDocument | null> => {
    try {
      if (!user_id) {
        throw new Error('User ID is required');
      }
      return await UserConfiguration.findOne({ user_id });
    } catch (error: any) {
      throw new Error(`Error fetching user configuration by user ID: ${error.message}`);
    }
  }
};
