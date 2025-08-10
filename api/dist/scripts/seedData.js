import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { clearAllData, seedUsers, seedProducts, seedUserConfigurations, logAllCreatedData } from './seeds/seedHelpers.js';
// Load environment variables
dotenv.config();
const seedData = async () => {
    try {
        // Connect to MongoDB
        const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/graphql-users';
        await mongoose.connect(mongoURI);
        console.log('✅ Connected to MongoDB');
        // Clear existing data
        await clearAllData();
        // Create all data
        const createdUsers = await seedUsers();
        const createdProducts = await seedProducts();
        const createdUserConfigurations = await seedUserConfigurations(createdUsers, createdProducts);
        // Log all created data
        logAllCreatedData(createdUsers, createdProducts, createdUserConfigurations);
        process.exit(0);
    }
    catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
};
seedData();
//# sourceMappingURL=seedData.js.map