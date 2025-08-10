import { User } from '../../models/User.js';
import { UserDocument } from '../../interfaces/IUser.js';
import { UserResolverArgs } from '../types/resolverTypes.js';

export const userQueries = {
  // Get all users
  users: async (): Promise<UserDocument[]> => {
    try {
      return await User.find().sort({ createdAt: -1 });
    } catch (error: any) {
      throw new Error(`Error fetching users: ${error.message}`);
    }
  },

  // Get a user by ID
  user: async (_: any, { id }: UserResolverArgs): Promise<UserDocument | null> => {
    try {
      if (!id) {
        throw new Error('User ID is required');
      }
      return await User.findById(id);
    } catch (error: any) {
      throw new Error(`Error fetching user: ${error.message}`);
    }
  }
};
