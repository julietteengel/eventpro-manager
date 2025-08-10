import { applyAdjustment } from './utils.js';
/**
 * Calcula o ajuste de preço baseado nas condições climáticas de hoje e ontem.
 * @param params - { today, yesterday, config, basePrice }
 * @returns detalhes do ajuste de preço aplicado
 */
export function getWeatherAdjustment({ today, yesterday, config, basePrice = 100 }) {
    // Clientes podem definir o valor de ajuste para cada condição relevante
    let multiplicator = 1;
    const { type, value, type_unit } = config;
    // Helpers para identificar condições
    const isSunny = (item) => item.main.toLowerCase() === 'clear';
    const isCloudy = (item) => item.main.toLowerCase() === 'clouds';
    const isSnowing = (item) => item.main.toLowerCase() === 'snow';
    const isRaining = (item) => item.main.toLowerCase() === 'rain';
    const isWindy = (item) => item.wind_speed > 8;
    // Casos possíveis para Morro Makers (eventos outdoor, esportes, etc):
    // 1. Nevou ontem e não hoje (ski, pista boa)
    if (isSnowing(yesterday) && !isSnowing(today)) {
        multiplicator = applyAdjustment(multiplicator, type, value, type_unit);
    }
    // 2. Está nevando hoje
    if (isSnowing(today)) {
        multiplicator = applyAdjustment(multiplicator, type, value, type_unit);
    }
    // 3. Está chovendo hoje
    if (isRaining(today)) {
        multiplicator = applyAdjustment(multiplicator, type, value, type_unit);
    }
    // 4. Choveu ontem e hoje está ensolarado
    if (isRaining(yesterday) && isSunny(today)) {
        multiplicator = applyAdjustment(multiplicator, type, value, type_unit);
    }
    // 5. Está ventando forte hoje
    if (isWindy(today)) {
        multiplicator = applyAdjustment(multiplicator, type, value, type_unit);
    }
    // 6. Está nublado hoje
    if (isCloudy(today)) {
        multiplicator = applyAdjustment(multiplicator, type, value, type_unit);
    }
    // 7. Temperatura muito baixa
    if (today.temperature < 10) {
        multiplicator = applyAdjustment(multiplicator, type, value, type_unit);
    }
    // 8. Temperatura muito alta
    if (today.temperature > 32) {
        multiplicator = applyAdjustment(multiplicator, type, value, type_unit);
    }
    // Garante que multiplicador nunca seja negativo
    multiplicator = Math.max(multiplicator, 0.1);
    const adjustedPrice = basePrice * multiplicator;
    const adjustmentValue = adjustedPrice - basePrice;
    const adjustmentPercent = ((multiplicator - 1) * 100);
    return {
        basePrice,
        adjustedPrice,
        adjustmentValue,
        adjustmentPercent: Math.round(adjustmentPercent * 100) / 100,
        multiplier: multiplicator,
        wasAdjusted: multiplicator !== 1,
        adjustmentType: multiplicator > 1 ? 'increase' : multiplicator < 1 ? 'decrease' : 'none'
    };
}
/**
 * Calcula o multiplicador de preço baseado nas condições climáticas de hoje e ontem.
 * @param params - { today, yesterday, config }
 * @returns multiplicador para aplicar ao preço base
 */
export function getWeatherMultiplicator({ today, yesterday, config }) {
    return getWeatherAdjustment({ today, yesterday, config }).multiplier;
}
//# sourceMappingURL=getWeatherValue.js.map