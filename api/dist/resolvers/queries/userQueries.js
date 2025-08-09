import { User } from '../../models/User.js';
export const userQueries = {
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
    user: async (_, { id }) => {
        try {
            if (!id) {
                throw new Error('User ID is required');
            }
            return await User.findById(id);
        }
        catch (error) {
            throw new Error(`Error fetching user: ${error.message}`);
        }
    }
};
//# sourceMappingURL=userQueries.js.map