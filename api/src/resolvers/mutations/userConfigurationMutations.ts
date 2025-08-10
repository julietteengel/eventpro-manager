import { UserConfiguration } from '../../models/UserConfiguration.js';
import { UserConfigurationDocument } from '../../interfaces/IUserConfiguration.js';
import { UserConfigurationResolverArgs } from '../types/resolverTypes.js';

export const userConfigurationMutations = {
  // Create a new user configuration
  createUserConfiguration: async (_: any, { input }: UserConfigurationResolverArgs): Promise<UserConfigurationDocument> => {
    try {
      if (!input) {
        throw new Error('User configuration input is required');
      }
      const userConfiguration = new UserConfiguration(input);
      return await userConfiguration.save();
    } catch (error: any) {
      throw new Error(`Error creating user configuration: ${error.message}`);
    }
  },

  // Update a user configuration
  updateUserConfiguration: async (_: any, { id, input }: UserConfigurationResolverArgs): Promise<UserConfigurationDocument | null> => {
    try {
      if (!id) {
        throw new Error('User configuration ID is required');
      }
      if (!input) {
        throw new Error('User configuration input is required');
      }
      return await UserConfiguration.findByIdAndUpdate(id, input, { new: true });
    } catch (error: any) {
      throw new Error(`Error updating user configuration: ${error.message}`);
    }
  },

  // Delete a user configuration
  deleteUserConfiguration: async (_: any, { id }: UserConfigurationResolverArgs): Promise<boolean> => {
    try {
      if (!id) {
        throw new Error('User configuration ID is required');
      }
      const result = await UserConfiguration.findByIdAndDelete(id);
      return !!result;
    } catch (error: any) {
      throw new Error(`Error deleting user configuration: ${error.message}`);
    }
  }
};
