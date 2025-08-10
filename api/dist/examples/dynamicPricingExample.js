import { calculateDynamicPrice } from '../sdk/calculateDynamicPrice.js';
// Exemplo de como usar a função calculateDynamicPrice
// Produto de exemplo (Beach Tennis Court do nosso seed)
const exampleProduct = {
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
};
/**
 * Exemplo de uso da função calculateDynamicPrice
 */
export function exampleUsage() {
    // Parâmetros para o cálculo
    const params = {
        product: exampleProduct,
        reservationDate: new Date('2025-08-15T10:00:00'), // Sábado de manhã no verão
        currentDate: new Date('2025-08-10T00:00:00'),
        // Dados de clima (exemplo)
        weatherData: {
            today: {
                datetime: '2025-08-10T12:00:00',
                timestamp: Date.now(),
                temperature: 32,
                feels_like: 35,
                humidity: 70,
                pressure: 1013,
                description: 'Clear sky',
                main: 'Clear',
                wind_speed: 10,
                wind_direction: 180,
                clouds: 10,
                visibility: 10000,
                precipitation_probability: 0
            },
            yesterday: {
                datetime: '2025-08-09T12:00:00',
                timestamp: Date.now() - 86400000,
                temperature: 28,
                feels_like: 30,
                humidity: 65,
                pressure: 1015,
                description: 'Few clouds',
                main: 'Clouds',
                wind_speed: 8,
                wind_direction: 200,
                clouds: 25,
                visibility: 10000,
                precipitation_probability: 20
            }
        },
        // Dados de demanda
        ticketsSold: 15,
        totalCapacity: 50,
        salesExpectationBreakpoints: [
            {
                untilDate: new Date('2025-08-12'),
                expectedPercent: 40,
                action: {
                    type: 'increase',
                    value: 10,
                    type_unit: '%'
                }
            }
        ],
        // Localização para feriados
        location: {
            country: 'BR',
            state: 'SP'
        },
        // Gênero do usuário
        userGender: 'female'
    };
    // Calcular o preço dinâmico
    const result = calculateDynamicPrice(params);
    console.log('=== CÁLCULO DE PREÇO DINÂMICO ===');
    console.log(`Produto: ${exampleProduct.name}`);
    console.log(`Preço Base: R$ ${result.originalPrice.toFixed(2)}`);
    console.log(`Preço Final: R$ ${result.finalPrice.toFixed(2)}`);
    console.log(`Aumento Total: ${(((result.finalPrice - result.originalPrice) / result.originalPrice) * 100).toFixed(1)}%`);
    console.log('\n=== MULTIPLICADORES APLICADOS ===');
    Object.entries(result.appliedMultipliers).forEach(([key, value]) => {
        if (value !== undefined) {
            const percentage = ((value - 1) * 100).toFixed(1);
            const sign = value > 1 ? '+' : '';
            console.log(`${key}: ${value.toFixed(3)} (${sign}${percentage}%)`);
        }
    });
    console.log('\n=== BREAKDOWN DETALHADO ===');
    Object.entries(result.breakdown).forEach(([key, value]) => {
        if (value !== undefined) {
            console.log(`${key}: R$ ${value.toFixed(2)}`);
        }
    });
    return result;
}
// Exemplos de casos específicos
export function exampleWeekendPeakHours() {
    const params = {
        product: exampleProduct,
        reservationDate: new Date('2025-08-16T09:00:00'), // Domingo de manhã (peak hours)
        location: { country: 'BR' }
    };
    return calculateDynamicPrice(params);
}
export function exampleHolidayPricing() {
    const params = {
        product: exampleProduct,
        reservationDate: new Date('2025-12-25T15:00:00'), // Natal
        location: { country: 'BR' }
    };
    return calculateDynamicPrice(params);
}
export function exampleWinterPricing() {
    const params = {
        product: exampleProduct,
        reservationDate: new Date('2025-12-15T15:00:00'), // Inverno (season não configurada)
        location: { country: 'BR' }
    };
    return calculateDynamicPrice(params);
}
(async () => {
    console.log('=== EXEMPLO DE PREÇO DINÂMICO ===');
    let result = exampleUsage();
    console.log(`Preço Final: R$ ${result.finalPrice.toFixed(2)}`);
    console.log('\n=== EXEMPLO DE HORÁRIOS DE PICO ===');
    const weekendPeakResult = exampleWeekendPeakHours();
    console.log(`Preço Final (Fins de Semana): R$ ${weekendPeakResult.finalPrice.toFixed(2)}`);
    console.log('\n=== EXEMPLO DE PREÇO EM FERIADO ===');
    const holidayResult = exampleHolidayPricing();
    console.log(`Preço Final (Feriado): R$ ${holidayResult.finalPrice.toFixed(2)}`);
    console.log('\n=== EXEMPLO DE PREÇO NO INVERNO ===');
    const winterResult = exampleWinterPricing();
    console.log(`Preço Final (Inverno): R$ ${winterResult.finalPrice.toFixed(2)}`);
})();
//# sourceMappingURL=dynamicPricingExample.js.map