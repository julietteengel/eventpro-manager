import { UserConfiguration } from '../../models/UserConfiguration.js';
export const userConfigurationMutations = {
    // Create a new user configuration
    createUserConfiguration: async (_, { input }) => {
        try {
            if (!input) {
                throw new Error('User configuration input is required');
            }
            const userConfiguration = new UserConfiguration(input);
            return await userConfiguration.save();
        }
        catch (error) {
            throw new Error(`Error creating user configuration: ${error.message}`);
        }
    },
    // Update a user configuration
    updateUserConfiguration: async (_, { id, input }) => {
        try {
            if (!id) {
                throw new Error('User configuration ID is required');
            }
            if (!input) {
                throw new Error('User configuration input is required');
            }
            return await UserConfiguration.findByIdAndUpdate(id, input, { new: true });
        }
        catch (error) {
            throw new Error(`Error updating user configuration: ${error.message}`);
        }
    },
    // Delete a user configuration
    deleteUserConfiguration: async (_, { id }) => {
        try {
            if (!id) {
                throw new Error('User configuration ID is required');
            }
            const result = await UserConfiguration.findByIdAndDelete(id);
            return !!result;
        }
        catch (error) {
            throw new Error(`Error deleting user configuration: ${error.message}`);
        }
    }
};
//# sourceMappingURL=userConfigurationMutations.js.map