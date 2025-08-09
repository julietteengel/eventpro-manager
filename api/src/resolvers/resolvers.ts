import { User, UserDocument } from '../models/User.js';
import {
  CreateUserInput,
  UpdateUserInput,
  GraphQLContext
} from '../types/index.js';

interface ResolverArgs {
  id?: string;
  input?: CreateUserInput | UpdateUserInput;
}

export const resolvers = {
  Query: {
    // Get all users
    users: async (): Promise<UserDocument[]> => {
      try {
        return await User.find().sort({ createdAt: -1 });
      } catch (error: any) {
        throw new Error(`Error fetching users: ${error.message}`);
      }
    },

    // Get a user by ID
    user: async (parent: any, args: ResolverArgs): Promise<UserDocument | null> => {
      try {
        const user = await User.findById(args.id);
        if (!user) {
          throw new Error('User not found');
        }
        return user;
      } catch (error: any) {
        throw new Error(`Error fetching user: ${error.message}`);
      }
    }
  },

  Mutation: {
    // Create a new user
    createUser: async (parent: any, args: { input: CreateUserInput }): Promise<UserDocument> => {
      try {
        const newUser = new User(args.input);
        return await newUser.save();
      } catch (error: any) {
        if (error.code === 11000) {
          throw new Error('Email already exists');
        }
        throw new Error(`Error creating user: ${error.message}`);
      }
    },

    // Update a user
    updateUser: async (parent: any, args: { id: string; input: UpdateUserInput }): Promise<UserDocument | null> => {
      try {
        const updatedUser = await User.findByIdAndUpdate(
          args.id,
          args.input,
          { new: true, runValidators: true }
        );

        if (!updatedUser) {
          throw new Error('User not found');
        }

        return updatedUser;
      } catch (error: any) {
        if (error.code === 11000) {
          throw new Error('Email already exists');
        }
        throw new Error(`Error updating user: ${error.message}`);
      }
    },

    // Delete a user
    deleteUser: async (parent: any, args: { id: string }): Promise<boolean> => {
      try {
        const deletedUser = await User.findByIdAndDelete(args.id);
        return !!deletedUser;
      } catch (error: any) {
        throw new Error(`Error deleting user: ${error.message}`);
      }
    }
  }
};
