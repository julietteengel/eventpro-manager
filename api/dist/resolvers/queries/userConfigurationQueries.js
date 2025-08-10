import { UserConfiguration } from '../../models/UserConfiguration.js';
export const userConfigurationQueries = {
    // Get all user configurations
    userConfigurations: async () => {
        try {
            return await UserConfiguration.find().sort({ createdAt: -1 });
        }
        catch (error) {
            throw new Error(`Error fetching user configurations: ${error.message}`);
        }
    },
    // Get a user configuration by ID
    userConfiguration: async (_, { id }) => {
        try {
            if (!id) {
                throw new Error('User configuration ID is required');
            }
            return await UserConfiguration.findById(id);
        }
        catch (error) {
            throw new Error(`Error fetching user configuration: ${error.message}`);
        }
    },
    // Get a user configuration by user ID
    userConfigurationByUserId: async (_, { user_id }) => {
        try {
            if (!user_id) {
                throw new Error('User ID is required');
            }
            return await UserConfiguration.findOne({ user_id });
        }
        catch (error) {
            throw new Error(`Error fetching user configuration by user ID: ${error.message}`);
        }
    }
};
//# sourceMappingURL=userConfigurationQueries.js.map