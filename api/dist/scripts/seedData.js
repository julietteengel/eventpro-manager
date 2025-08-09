import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { User } from '../models/User.js';
import { Product } from '../models/Product.js';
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
                stock: 50,
                price_options: {
                    increase_amount: 10,
                    increase_type: '%'
                },
                price_setting: {
                    weather: {
                        type: 'increase',
                        value: 20,
                        type_unit: '%'
                    },
                    demand: {
                        type: 'increase',
                        value: 15,
                        type_unit: '%'
                    },
                    holidays: {
                        type: 'increase',
                        value: 30,
                        type_unit: '%'
                    },
                    gender: {
                        type: 'decrease',
                        value: 5,
                        type_unit: '%'
                    },
                    is_peak_hours_enabled: false,
                    peak_hours: {
                        type: 'increase',
                        value: 0,
                        type_unit: '%',
                        peak_days: [],
                        peak_hours: {
                            start: '09:00',
                            end: '17:00'
                        }
                    }
                }
            },
            {
                name: 'Beach Tennis Court',
                description: 'Premium beach tennis court rental per hour',
                base_price: 40.00,
                current_price: 45.00,
                stock: 8,
                price_options: {
                    increase_amount: 5,
                    increase_type: 'UNIT'
                },
                price_setting: {
                    weather: {
                        type: 'increase',
                        value: 25,
                        type_unit: '%'
                    },
                    demand: {
                        type: 'increase',
                        value: 20,
                        type_unit: '%'
                    },
                    holidays: {
                        type: 'increase',
                        value: 35,
                        type_unit: '%'
                    },
                    gender: {
                        type: 'increase',
                        value: 0,
                        type_unit: '%'
                    },
                    is_peak_hours_enabled: true,
                    peak_hours: {
                        type: 'increase',
                        value: 30,
                        type_unit: '%',
                        peak_days: ['saturday', 'sunday'],
                        peak_hours: {
                            start: '08:00',
                            end: '12:00'
                        }
                    }
                }
            },
            {
                name: 'Padel Court',
                description: 'Modern padel tennis court with equipment included',
                base_price: 35.00,
                current_price: 42.00,
                stock: 12,
                price_options: {
                    increase_amount: 20,
                    increase_type: '%'
                },
                price_setting: {
                    weather: {
                        type: 'increase',
                        value: 15,
                        type_unit: '%'
                    },
                    demand: {
                        type: 'increase',
                        value: 25,
                        type_unit: '%'
                    },
                    holidays: {
                        type: 'increase',
                        value: 40,
                        type_unit: '%'
                    },
                    gender: {
                        type: 'decrease',
                        value: 10,
                        type_unit: '%'
                    },
                    is_peak_hours_enabled: true,
                    peak_hours: {
                        type: 'increase',
                        value: 25,
                        type_unit: '%',
                        peak_days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'],
                        peak_hours: {
                            start: '18:00',
                            end: '22:00'
                        }
                    }
                }
            },
            {
                name: 'Football Field',
                description: 'Full-size football field rental for teams',
                base_price: 80.00,
                current_price: 88.00,
                stock: 4,
                price_options: {
                    increase_amount: 10,
                    increase_type: 'UNIT'
                },
                price_setting: {
                    weather: {
                        type: 'decrease',
                        value: 20,
                        type_unit: '%'
                    },
                    demand: {
                        type: 'increase',
                        value: 30,
                        type_unit: '%'
                    },
                    holidays: {
                        type: 'increase',
                        value: 25,
                        type_unit: '%'
                    },
                    gender: {
                        type: 'increase',
                        value: 5,
                        type_unit: '%'
                    },
                    is_peak_hours_enabled: true,
                    peak_hours: {
                        type: 'increase',
                        value: 40,
                        type_unit: '%',
                        peak_days: ['saturday', 'sunday'],
                        peak_hours: {
                            start: '14:00',
                            end: '18:00'
                        }
                    }
                }
            },
            {
                name: 'Rooftop Event Space',
                description: 'Premium rooftop space for private events and parties',
                base_price: 150.00,
                current_price: 165.00,
                stock: 1,
                price_options: {
                    increase_amount: 15,
                    increase_type: '%'
                },
                price_setting: {
                    weather: {
                        type: 'decrease',
                        value: 30,
                        type_unit: '%'
                    },
                    demand: {
                        type: 'increase',
                        value: 50,
                        type_unit: '%'
                    },
                    holidays: {
                        type: 'increase',
                        value: 75,
                        type_unit: '%'
                    },
                    gender: {
                        type: 'increase',
                        value: 0,
                        type_unit: '%'
                    },
                    is_peak_hours_enabled: true,
                    peak_hours: {
                        type: 'increase',
                        value: 60,
                        type_unit: '%',
                        peak_days: ['friday', 'saturday'],
                        peak_hours: {
                            start: '19:00',
                            end: '23:00'
                        }
                    }
                }
            }
        ];
        const createdProducts = await Product.insertMany(products);
        console.log(`✅ Created ${createdProducts.length} products`);
        // Log created data
        console.log('\n📊 Created Users:');
        createdUsers.forEach(user => {
            console.log(`   - ${user.name} (${user.email})`);
        });
        console.log('\n🏢 Created Products with Price Settings:');
        createdProducts.forEach(product => {
            console.log(`   - ${product.name}: $${product.current_price} (base: $${product.base_price}) | Stock: ${product.stock}`);
            console.log(`     Weather: ${product.price_setting.weather.type} ${product.price_setting.weather.value}${product.price_setting.weather.type_unit}`);
            console.log(`     Demand: ${product.price_setting.demand.type} ${product.price_setting.demand.value}${product.price_setting.demand.type_unit}`);
            console.log(`     Holidays: ${product.price_setting.holidays.type} ${product.price_setting.holidays.value}${product.price_setting.holidays.type_unit}`);
            console.log(`     Gender: ${product.price_setting.gender.type} ${product.price_setting.gender.value}${product.price_setting.gender.type_unit}`);
            if (product.price_setting.is_peak_hours_enabled) {
                console.log(`     Peak Hours: ${product.price_setting.peak_hours.type} ${product.price_setting.peak_hours.value}${product.price_setting.peak_hours.type_unit} on ${product.price_setting.peak_hours.peak_days.join(', ')} from ${product.price_setting.peak_hours.peak_hours.start} to ${product.price_setting.peak_hours.peak_hours.end}`);
            }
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