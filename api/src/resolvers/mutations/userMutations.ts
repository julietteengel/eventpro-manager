import { User } from '../../models/User.js';
import { UserDocument } from '../../interfaces/IUser.js';
import { UserResolverArgs } from '../types/resolverTypes.js';

export const userMutations = {
  // Create a new user
  createUser: async (_: any, { input }: UserResolverArgs): Promise<UserDocument> => {
    try {
      if (!input) {
        throw new Error('User input is required');
      }
      const user = new User(input);
      return await user.save();
    } catch (error: any) {
      throw new Error(`Error creating user: ${error.message}`);
    }
  },

  // Update a user
  updateUser: async (_: any, { id, input }: UserResolverArgs): Promise<UserDocument | null> => {
    try {
      if (!id) {
        throw new Error('User ID is required');
      }
      if (!input) {
        throw new Error('User input is required');
      }
      return await User.findByIdAndUpdate(id, input, { new: true });
    } catch (error: any) {
      throw new Error(`Error updating user: ${error.message}`);
    }
  },

  // Delete a user
  deleteUser: async (_: any, { id }: UserResolverArgs): Promise<boolean> => {
    try {
      if (!id) {
        throw new Error('User ID is required');
      }
      const result = await User.findByIdAndDelete(id);
      return !!result;
    } catch (error: any) {
      throw new Error(`Error deleting user: ${error.message}`);
    }
  }
};
