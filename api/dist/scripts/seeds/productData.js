export const productsData = [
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
            },
            is_time_enabled: false,
            time_config: {
                type: 'increase',
                value: 0,
                type_unit: '%',
                peak_days: [],
                peak_hours: {
                    start: '09:00',
                    end: '17:00'
                }
            },
            is_season_enabled: false,
            season_config: {
                type: 'increase',
                value: 0,
                type_unit: '%',
                seasons: []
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
                peak_days: [
                    {
                        day: 'saturday',
                        hours: [
                            { start: '08:00', end: '12:00' }
                        ]
                    },
                    {
                        day: 'sunday',
                        hours: [
                            { start: '08:00', end: '12:00' }
                        ]
                    }
                ],
                peak_hours: {
                    start: '08:00',
                    end: '12:00'
                }
            },
            is_time_enabled: true,
            time_config: {
                type: 'increase',
                value: 15,
                type_unit: '%',
                peak_days: [
                    {
                        day: 'friday',
                        hours: [
                            { start: '20:00', end: '23:00' }
                        ]
                    },
                    {
                        day: 'saturday',
                        hours: [
                            { start: '20:00', end: '23:00' }
                        ]
                    },
                    {
                        day: 'sunday',
                        hours: [
                            { start: '20:00', end: '23:00' }
                        ]
                    }
                ],
                peak_hours: {
                    start: '20:00',
                    end: '23:00'
                }
            },
            is_season_enabled: true,
            season_config: {
                type: 'increase',
                value: 20,
                type_unit: '%',
                seasons: ['summer']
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
                peak_days: [
                    {
                        day: 'monday',
                        hours: [
                            { start: '18:00', end: '22:00' }
                        ]
                    },
                    {
                        day: 'tuesday',
                        hours: [
                            { start: '18:00', end: '22:00' }
                        ]
                    },
                    {
                        day: 'wednesday',
                        hours: [
                            { start: '18:00', end: '22:00' }
                        ]
                    },
                    {
                        day: 'thursday',
                        hours: [
                            { start: '18:00', end: '22:00' }
                        ]
                    },
                    {
                        day: 'friday',
                        hours: [
                            { start: '18:00', end: '22:00' }
                        ]
                    }
                ],
                peak_hours: {
                    start: '18:00',
                    end: '22:00'
                }
            },
            is_time_enabled: true,
            time_config: {
                type: 'increase',
                value: 20,
                type_unit: '%',
                peak_days: [
                    {
                        day: 'tuesday',
                        hours: [
                            { start: '12:00', end: '14:00' }
                        ]
                    },
                    {
                        day: 'thursday',
                        hours: [
                            { start: '12:00', end: '14:00' }
                        ]
                    }
                ],
                peak_hours: {
                    start: '12:00',
                    end: '14:00'
                }
            },
            is_season_enabled: true,
            season_config: {
                type: 'increase',
                value: 30,
                type_unit: '%',
                seasons: ['spring', 'summer']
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
                peak_days: [
                    {
                        day: 'saturday',
                        hours: [
                            { start: '14:00', end: '18:00' }
                        ]
                    },
                    {
                        day: 'sunday',
                        hours: [
                            { start: '14:00', end: '18:00' }
                        ]
                    }
                ],
                peak_hours: {
                    start: '14:00',
                    end: '18:00'
                }
            },
            is_time_enabled: false,
            time_config: {
                type: 'increase',
                value: 0,
                type_unit: '%',
                peak_days: [],
                peak_hours: {
                    start: '09:00',
                    end: '17:00'
                }
            },
            is_season_enabled: false,
            season_config: {
                type: 'decrease',
                value: 10,
                type_unit: '%',
                seasons: []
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
                peak_days: [
                    {
                        day: 'friday',
                        hours: [
                            { start: '19:00', end: '23:00' }
                        ]
                    },
                    {
                        day: 'saturday',
                        hours: [
                            { start: '19:00', end: '23:00' }
                        ]
                    }
                ],
                peak_hours: {
                    start: '19:00',
                    end: '23:00'
                }
            },
            is_time_enabled: true,
            time_config: {
                type: 'increase',
                value: 50,
                type_unit: '%',
                peak_days: [
                    {
                        day: 'saturday',
                        hours: [
                            { start: '22:00', end: '02:00' }
                        ]
                    },
                    {
                        day: 'sunday',
                        hours: [
                            { start: '22:00', end: '02:00' }
                        ]
                    }
                ],
                peak_hours: {
                    start: '22:00',
                    end: '02:00'
                }
            },
            is_season_enabled: true,
            season_config: {
                type: 'increase',
                value: 25,
                type_unit: '%',
                seasons: ['spring', 'summer', 'autumn']
            }
        }
    }
];
//# sourceMappingURL=productData.js.map