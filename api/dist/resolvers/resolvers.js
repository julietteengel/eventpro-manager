import { User } from '../models/User.js';
export const resolvers = {
    Query: {
        // Get all users
        users: async () => {
            try {
                return await User.find().sort({ createdAt: -1 });
            }
            catch (error) {
                throw new Error(`Error fetching users: ${error.message}`);
            }
        },
        // Get a user by ID
        user: async (parent, args) => {
            try {
                const user = await User.findById(args.id);
                if (!user) {
                    throw new Error('User not found');
                }
                return user;
            }
            catch (error) {
                throw new Error(`Error fetching user: ${error.message}`);
            }
        }
    },
    Mutation: {
        // Create a new user
        createUser: async (parent, args) => {
            try {
                const newUser = new User(args.input);
                return await newUser.save();
            }
            catch (error) {
                if (error.code === 11000) {
                    throw new Error('Email already exists');
                }
                throw new Error(`Error creating user: ${error.message}`);
            }
        },
        // Update a user
        updateUser: async (parent, args) => {
            try {
                const updatedUser = await User.findByIdAndUpdate(args.id, args.input, { new: true, runValidators: true });
                if (!updatedUser) {
                    throw new Error('User not found');
                }
                return updatedUser;
            }
            catch (error) {
                if (error.code === 11000) {
                    throw new Error('Email already exists');
                }
                throw new Error(`Error updating user: ${error.message}`);
            }
        },
        // Delete a user
        deleteUser: async (parent, args) => {
            try {
                const deletedUser = await User.findByIdAndDelete(args.id);
                return !!deletedUser;
            }
            catch (error) {
                throw new Error(`Error deleting user: ${error.message}`);
            }
        }
    }
};
//# sourceMappingURL=resolvers.js.map