import mongoose from 'mongoose';
const connectDB = async () => {
    try {
        const mongoURI = process.env.MONGODB_URI;
        if (!mongoURI) {
            console.error('❌ MONGODB_URI not found in environment variables');
            process.exit(1);
        }
        const conn = await mongoose.connect(mongoURI);
        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
        // Log quando a conexão for perdida
        mongoose.connection.on('disconnected', () => {
            console.log('❌ MongoDB disconnected');
        });
        // Log quando houver erro
        mongoose.connection.on('error', (err) => {
            console.error('❌ MongoDB connection error:', err);
        });
    }
    catch (error) {
        console.error('❌ Error connecting to MongoDB:', error);
        console.log('💡 Troubleshooting tips:');
        console.log('   - Check if MongoDB is running (for local setup)');
        console.log('   - Verify your connection string is correct');
        console.log('   - Ensure your IP is whitelisted (for MongoDB Atlas)');
        process.exit(1);
    }
};
export default connectDB;
//# sourceMappingURL=database.js.map