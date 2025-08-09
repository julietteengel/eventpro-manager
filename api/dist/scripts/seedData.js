import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { User } from '../models/User.js';
import { Product } from '../models/Product.js';
import { UserConfiguration } from '../models/UserConfiguration.js';
// Load environment variables
dotenv.config();
const seedData = async () => {
    try {
        // Connect to MongoDB
        const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/graphql-users';
        await mongoose.connect(mongoURI);
        console.log('✅ Connected to MongoDB');
        // Clear existing data
        await User.deleteMany({});
        await Product.deleteMany({});
        await UserConfiguration.deleteMany({});
        console.log('🗑️  Cleared existing data');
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
        // Create initial products
        const products = [
            {
                name: 'Trampoline Session',
                description: 'Fun trampoline jumping session for all ages',
                base_price: 25.00,
                current_price: 25.00,
                price_options: {
                    increase_amount: 10,
                    increase_type: '%'
                },
                price_setting: {
                    is_weather_enabled: {
                        type: 'increase',
                        value: 20,
                        type_unit: '%'
                    },
                    is_demand_enabled: {
                        type: 'increase',
                        value: 15,
                        type_unit: '%'
                    },
                    is_holidays_enabled: {
                        type: 'increase',
                        value: 30,
                        type_unit: '%'
                    },
                    is_gender_enabled: {
                        type: 'decrease',
                        value: 5,
                        type_unit: '%'
                    }
                }
            },
            {
                name: 'Beach Tennis Court',
                description: 'Premium beach tennis court rental per hour',
                base_price: 40.00,
                current_price: 45.00,
                price_options: {
                    increase_amount: 5,
                    increase_type: 'UNIT'
                },
                price_setting: {
                    is_weather_enabled: {
                        type: 'increase',
                        value: 25,
                        type_unit: '%'
                    },
                    is_demand_enabled: {
                        type: 'increase',
                        value: 20,
                        type_unit: '%'
                    },
                    is_holidays_enabled: {
                        type: 'increase',
                        value: 35,
                        type_unit: '%'
                    },
                    is_gender_enabled: {
                        type: 'increase',
                        value: 0,
                        type_unit: '%'
                    }
                }
            },
            {
                name: 'Padel Court',
                description: 'Modern padel tennis court with equipment included',
                base_price: 35.00,
                current_price: 42.00,
                price_options: {
                    increase_amount: 20,
                    increase_type: '%'
                },
                price_setting: {
                    is_weather_enabled: {
                        type: 'increase',
                        value: 15,
                        type_unit: '%'
                    },
                    is_demand_enabled: {
                        type: 'increase',
                        value: 25,
                        type_unit: '%'
                    },
                    is_holidays_enabled: {
                        type: 'increase',
                        value: 40,
                        type_unit: '%'
                    },
                    is_gender_enabled: {
                        type: 'decrease',
                        value: 10,
                        type_unit: '%'
                    }
                }
            },
            {
                name: 'Football Field',
                description: 'Full-size football field rental for teams',
                base_price: 80.00,
                current_price: 88.00,
                price_options: {
                    increase_amount: 10,
                    increase_type: 'UNIT'
                },
                price_setting: {
                    is_weather_enabled: {
                        type: 'decrease',
                        value: 20,
                        type_unit: '%'
                    },
                    is_demand_enabled: {
                        type: 'increase',
                        value: 30,
                        type_unit: '%'
                    },
                    is_holidays_enabled: {
                        type: 'increase',
                        value: 25,
                        type_unit: '%'
                    },
                    is_gender_enabled: {
                        type: 'increase',
                        value: 5,
                        type_unit: '%'
                    }
                }
            },
            {
                name: 'Rooftop Event Space',
                description: 'Premium rooftop space for private events and parties',
                base_price: 150.00,
                current_price: 165.00,
                price_options: {
                    increase_amount: 15,
                    increase_type: '%'
                },
                price_setting: {
                    is_weather_enabled: {
                        type: 'decrease',
                        value: 30,
                        type_unit: '%'
                    },
                    is_demand_enabled: {
                        type: 'increase',
                        value: 50,
                        type_unit: '%'
                    },
                    is_holidays_enabled: {
                        type: 'increase',
                        value: 75,
                        type_unit: '%'
                    },
                    is_gender_enabled: {
                        type: 'increase',
                        value: 0,
                        type_unit: '%'
                    }
                }
            }
        ];
        const createdProducts = await Product.insertMany(products);
        console.log(`✅ Created ${createdProducts.length} products`);
        // Create user configurations for each user
        const userConfigurations = createdUsers.map(user => ({
            user_id: user._id.toString(),
            is_weather_enabled: {
                type: 'increase',
                value: 15,
                type_unit: '%'
            },
            is_demand_enabled: {
                type: 'increase',
                value: 20,
                type_unit: '%'
            },
            is_holidays_enabled: {
                type: 'increase',
                value: 25,
                type_unit: '%'
            },
            is_gender_enabled: {
                type: 'decrease',
                value: 5,
                type_unit: '%'
            }
        }));
        const createdConfigurations = await UserConfiguration.insertMany(userConfigurations);
        console.log(`✅ Created ${createdConfigurations.length} user configurations`);
        // Log created data
        console.log('\n📊 Created Users:');
        createdUsers.forEach(user => {
            console.log(`   - ${user.name} (${user.email})`);
        });
        console.log('\n🏢 Created Products with Price Settings:');
        createdProducts.forEach(product => {
            console.log(`   - ${product.name}: $${product.current_price} (base: $${product.base_price})`);
            console.log(`     Weather: ${product.price_setting.is_weather_enabled.type} ${product.price_setting.is_weather_enabled.value}${product.price_setting.is_weather_enabled.type_unit}`);
            console.log(`     Demand: ${product.price_setting.is_demand_enabled.type} ${product.price_setting.is_demand_enabled.value}${product.price_setting.is_demand_enabled.type_unit}`);
            console.log(`     Holidays: ${product.price_setting.is_holidays_enabled.type} ${product.price_setting.is_holidays_enabled.value}${product.price_setting.is_holidays_enabled.type_unit}`);
            console.log(`     Gender: ${product.price_setting.is_gender_enabled.type} ${product.price_setting.is_gender_enabled.value}${product.price_setting.is_gender_enabled.type_unit}`);
        });
        console.log('\n⚙️ Created User Configurations:');
        createdConfigurations.forEach((config, index) => {
            console.log(`   - User ${createdUsers[index].name}: Weather(${config.is_weather_enabled.type} ${config.is_weather_enabled.value}${config.is_weather_enabled.type_unit})`);
        });
        process.exit(0);
    }
    catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
};
seedData();
//# sourceMappingURL=seedData.js.map