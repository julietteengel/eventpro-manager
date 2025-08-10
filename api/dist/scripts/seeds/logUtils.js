export const logCreatedData = (createdUsers, createdProducts, createdUserConfigurations) => {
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
        if (product.price_setting.is_time_enabled) {
            console.log(`     Time Settings: ${product.price_setting.time_config.type} ${product.price_setting.time_config.value}${product.price_setting.time_config.type_unit} on ${product.price_setting.time_config.peak_days.join(', ')} from ${product.price_setting.time_config.peak_hours.start} to ${product.price_setting.time_config.peak_hours.end}`);
        }
    });
    console.log('\n⚙️ Created User Configurations:');
    createdUserConfigurations.forEach((config, index) => {
        const user = createdUsers[index];
        const product = createdProducts[index];
        console.log(`   - ${user.name} → ${product.name}`);
        console.log(`     Weather: ${config.is_weather_enabled.type} ${config.is_weather_enabled.value}${config.is_weather_enabled.type_unit}`);
        console.log(`     Demand: ${config.is_demand_enabled.type} ${config.is_demand_enabled.value}${config.is_demand_enabled.type_unit}`);
        console.log(`     Holidays: ${config.is_holidays_enabled.type} ${config.is_holidays_enabled.value}${config.is_holidays_enabled.type_unit}`);
        console.log(`     Gender: ${config.is_gender_enabled.type} ${config.is_gender_enabled.value}${config.is_gender_enabled.type_unit}`);
        if (config.is_time_enabled.enabled) {
            console.log(`     Time Settings: ${config.is_time_enabled.peak_hours_config.type} ${config.is_time_enabled.peak_hours_config.value}${config.is_time_enabled.peak_hours_config.type_unit} on ${config.is_time_enabled.peak_hours_config.peak_days.join(', ')} from ${config.is_time_enabled.peak_hours_config.peak_hours.start} to ${config.is_time_enabled.peak_hours_config.peak_hours.end}`);
        }
        else {
            console.log(`     Time Settings: disabled`);
        }
    });
};
//# sourceMappingURL=logUtils.js.map