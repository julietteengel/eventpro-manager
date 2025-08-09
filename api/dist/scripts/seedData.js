import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { User } from '../models/User.js';
// Load environment variables
dotenv.config();
const seedUsers = async () => {
    try {
        // Connect to MongoDB
        const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/graphql-users';
        await mongoose.connect(mongoURI);
        console.log('✅ Connected to MongoDB');
        // Clear existing data
        await User.deleteMany({});
        console.log('🗑️  Cleared existing users');
        // Create initial users
        const users = [
            {
                name: 'John Doe',
                email: 'john@example.com',
                age: 30
            },
            {
                name: 'Jane Smith',
                email: 'jane@example.com',
                age: 25
            },
            {
                name: 'Bob Wilson',
                email: 'bob@example.com',
                age: 35
            }
        ];
        const createdUsers = await User.insertMany(users);
        console.log(`✅ Created ${createdUsers.length} users`);
        // Log created users
        createdUsers.forEach(user => {
            console.log(`   - ${user.name} (${user.email})`);
        });
        process.exit(0);
    }
    catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
};
seedUsers();
//# sourceMappingURL=seedData.js.map