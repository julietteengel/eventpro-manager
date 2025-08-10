import { User } from '../../models/User.js';
export const userMutations = {
    // Create a new user
    createUser: async (_, { input }) => {
        try {
            if (!input) {
                throw new Error('User input is required');
            }
            const user = new User(input);
            return await user.save();
        }
        catch (error) {
            throw new Error(`Error creating user: ${error.message}`);
        }
    },
    // Update a user
    updateUser: async (_, { id, input }) => {
        try {
            if (!id) {
                throw new Error('User ID is required');
            }
            if (!input) {
                throw new Error('User input is required');
            }
            return await User.findByIdAndUpdate(id, input, { new: true });
        }
        catch (error) {
            throw new Error(`Error updating user: ${error.message}`);
        }
    },
    // Delete a user
    deleteUser: async (_, { id }) => {
        try {
            if (!id) {
                throw new Error('User ID is required');
            }
            const result = await User.findByIdAndDelete(id);
            return !!result;
        }
        catch (error) {
            throw new Error(`Error deleting user: ${error.message}`);
        }
    }
};
//# sourceMappingURL=userMutations.js.map