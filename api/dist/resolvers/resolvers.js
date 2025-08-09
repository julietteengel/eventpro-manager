import { User } from '../models/User.js';
import { Product } from '../models/Product.js';
import { UserConfiguration } from '../models/UserConfiguration.js';
import { weatherService } from '../services/weatherService.js';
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
        },
        // Get all products
        products: async () => {
            try {
                return await Product.find().sort({ createdAt: -1 });
            }
            catch (error) {
                throw new Error(`Error fetching products: ${error.message}`);
            }
        },
        // Get a product by ID
        product: async (parent, args) => {
            try {
                const product = await Product.findById(args.id);
                if (!product) {
                    throw new Error('Product not found');
                }
                return product;
            }
            catch (error) {
                throw new Error(`Error fetching product: ${error.message}`);
            }
        },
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
        userConfiguration: async (parent, args) => {
            try {
                const config = await UserConfiguration.findById(args.id);
                if (!config) {
                    throw new Error('User configuration not found');
                }
                return config;
            }
            catch (error) {
                throw new Error(`Error fetching user configuration: ${error.message}`);
            }
        },
        // Get a user configuration by user ID
        userConfigurationByUserId: async (parent, args) => {
            try {
                const config = await UserConfiguration.findOne({ user_id: args.user_id });
                if (!config) {
                    throw new Error('User configuration not found for this user');
                }
                return config;
            }
            catch (error) {
                throw new Error(`Error fetching user configuration: ${error.message}`);
            }
        },
        // Weather queries
        weather: async (parent, args) => {
            try {
                if (!args.input) {
                    throw new Error('Weather input is required');
                }
                return await weatherService.getCurrentWeather(args.input);
            }
            catch (error) {
                throw new Error(`Error fetching weather: ${error.message}`);
            }
        },
        weatherByCity: async (parent, args) => {
            try {
                if (!args.city) {
                    throw new Error('City name is required');
                }
                const units = args.units || 'metric';
                return await weatherService.getWeatherByCity(args.city, units);
            }
            catch (error) {
                throw new Error(`Error fetching weather for ${args.city}: ${error.message}`);
            }
        },
        weatherByCoordinates: async (parent, args) => {
            try {
                if (args.lat === undefined || args.lon === undefined) {
                    throw new Error('Latitude and longitude are required');
                }
                const units = args.units || 'metric';
                return await weatherService.getWeatherByCoordinates(args.lat, args.lon, units);
            }
            catch (error) {
                throw new Error(`Error fetching weather for coordinates (${args.lat}, ${args.lon}): ${error.message}`);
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
        },
        // Create a new product
        createProduct: async (parent, args) => {
            try {
                const newProduct = new Product(args.input);
                return await newProduct.save();
            }
            catch (error) {
                throw new Error(`Error creating product: ${error.message}`);
            }
        },
        // Update a product
        updateProduct: async (parent, args) => {
            try {
                const updatedProduct = await Product.findByIdAndUpdate(args.id, args.input, { new: true, runValidators: true });
                if (!updatedProduct) {
                    throw new Error('Product not found');
                }
                return updatedProduct;
            }
            catch (error) {
                throw new Error(`Error updating product: ${error.message}`);
            }
        },
        // Delete a product
        deleteProduct: async (parent, args) => {
            try {
                const deletedProduct = await Product.findByIdAndDelete(args.id);
                return !!deletedProduct;
            }
            catch (error) {
                throw new Error(`Error deleting product: ${error.message}`);
            }
        },
        // Create a new user configuration
        createUserConfiguration: async (parent, args) => {
            try {
                const newConfig = new UserConfiguration(args.input);
                return await newConfig.save();
            }
            catch (error) {
                if (error.code === 11000) {
                    throw new Error('User configuration already exists for this user');
                }
                throw new Error(`Error creating user configuration: ${error.message}`);
            }
        },
        // Update a user configuration
        updateUserConfiguration: async (parent, args) => {
            try {
                const updatedConfig = await UserConfiguration.findByIdAndUpdate(args.id, args.input, { new: true, runValidators: true });
                if (!updatedConfig) {
                    throw new Error('User configuration not found');
                }
                return updatedConfig;
            }
            catch (error) {
                throw new Error(`Error updating user configuration: ${error.message}`);
            }
        },
        // Delete a user configuration
        deleteUserConfiguration: async (parent, args) => {
            try {
                const deletedConfig = await UserConfiguration.findByIdAndDelete(args.id);
                return !!deletedConfig;
            }
            catch (error) {
                throw new Error(`Error deleting user configuration: ${error.message}`);
            }
        }
    }
};
//# sourceMappingURL=resolvers.js.map