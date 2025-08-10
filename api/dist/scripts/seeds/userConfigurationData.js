export const getUserConfigurationsData = (createdUsers, createdProducts) => [
    {
        user_id: createdUsers[0]._id.toString(),
        product_id: createdProducts[0]._id.toString(),
        is_weather_enabled: {
            type: 'increase',
            value: 10,
            type_unit: '%'
        },
        is_demand_enabled: {
            type: 'increase',
            value: 15,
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
        },
        is_time_enabled: {
            enabled: true,
            peak_hours_config: {
                type: 'increase',
                value: 20,
                type_unit: '%',
                peak_days: [
                    {
                        day: 'monday',
                        hours: [
                            { start: '17:00', end: '20:00' }
                        ]
                    },
                    {
                        day: 'wednesday',
                        hours: [
                            { start: '17:00', end: '20:00' }
                        ]
                    },
                    {
                        day: 'friday',
                        hours: [
                            { start: '17:00', end: '20:00' }
                        ]
                    }
                ],
                peak_hours: {
                    start: '17:00',
                    end: '20:00'
                }
            }
        },
        is_season_enabled: {
            type: 'increase',
            value: 15,
            type_unit: '%',
            seasons: ['summer', 'winter']
        }
    },
    {
        user_id: createdUsers[1]._id.toString(),
        product_id: createdProducts[1]._id.toString(),
        is_weather_enabled: {
            type: 'increase',
            value: 20,
            type_unit: '%'
        },
        is_demand_enabled: {
            type: 'increase',
            value: 10,
            type_unit: '%'
        },
        is_holidays_enabled: {
            type: 'increase',
            value: 30,
            type_unit: '%'
        },
        is_gender_enabled: {
            type: 'increase',
            value: 0,
            type_unit: '%'
        },
        is_time_enabled: {
            enabled: true,
            peak_hours_config: {
                type: 'increase',
                value: 35,
                type_unit: '%',
                peak_days: [
                    {
                        day: 'saturday',
                        hours: [
                            { start: '10:00', end: '14:00' }
                        ]
                    },
                    {
                        day: 'sunday',
                        hours: [
                            { start: '10:00', end: '14:00' }
                        ]
                    }
                ],
                peak_hours: {
                    start: '10:00',
                    end: '14:00'
                }
            }
        },
        is_season_enabled: {
            type: 'increase',
            value: 25,
            type_unit: '%',
            seasons: ['summer']
        }
    },
    {
        user_id: createdUsers[2]._id.toString(),
        product_id: createdProducts[2]._id.toString(),
        is_weather_enabled: {
            type: 'decrease',
            value: 5,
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
        },
        is_time_enabled: {
            enabled: false,
            peak_hours_config: {
                type: 'increase',
                value: 0,
                type_unit: '%',
                peak_days: [],
                peak_hours: {
                    start: '09:00',
                    end: '17:00'
                }
            }
        },
        is_season_enabled: {
            type: 'decrease',
            value: 10,
            type_unit: '%',
            seasons: ['winter']
        }
    }
];
//# sourceMappingURL=userConfigurationData.js.map