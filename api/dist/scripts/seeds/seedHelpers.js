import { User } from '../../models/User.js';
import { Product } from '../../models/Product.js';
import { UserConfiguration } from '../../models/UserConfiguration.js';
import { usersData } from './userData.js';
import { productsData } from './productData.js';
import { getUserConfigurationsData } from './userConfigurationData.js';
import { logCreatedData } from './logUtils.js';
export const seedUsers = async () => {
    const createdUsers = await User.insertMany(usersData);
    console.log(`✅ Created ${createdUsers.length} users`);
    return createdUsers;
};
export const seedProducts = async () => {
    const createdProducts = await Product.insertMany(productsData);
    console.log(`✅ Created ${createdProducts.length} products`);
    return createdProducts;
};
export const seedUserConfigurations = async (createdUsers, createdProducts) => {
    const userConfigurations = getUserConfigurationsData(createdUsers, createdProducts);
    const createdUserConfigurations = await UserConfiguration.insertMany(userConfigurations);
    console.log(`✅ Created ${createdUserConfigurations.length} user configurations`);
    return createdUserConfigurations;
};
export const clearAllData = async () => {
    await User.deleteMany({});
    await Product.deleteMany({});
    await UserConfiguration.deleteMany({});
    console.log('🗑️  Cleared existing data');
};
export const logAllCreatedData = logCreatedData;
//# sourceMappingURL=seedHelpers.js.map