import Holidays from 'date-holidays';
import { applyAdjustment } from './utils.js';
/**
 * Calcula os detalhes do ajuste de preço baseado em feriados e finais de semana.
 * @param location - Localização (país, estado, cidade)
 * @param config - Configuração de preços (IConfigOption)
 * @param targetDate - Data para verificar (Date object ou string 'YYYY-MM-DD')
 * @param basePrice - Preço base para cálculo (opcional, padrão 100)
 * @returns detalhes do ajuste de preço aplicado
 */
export function getHolidayAdjustment(location, config, targetDate, basePrice = 100) {
    const hd = new Holidays(location.country ?? 'BR', location.state ?? '');
    const date = typeof targetDate === 'string' ? new Date(targetDate) : targetDate;
    const isHoliday = hd.isHoliday(date);
    const isWeekend = date.getDay() === 0 || date.getDay() === 6;
    let multiplier = 1;
    if (isHoliday || isWeekend) {
        multiplier = applyAdjustment(multiplier, config.type, config.value, config.type_unit);
    }
    const adjustedPrice = basePrice * multiplier;
    const adjustmentValue = adjustedPrice - basePrice;
    const adjustmentPercent = ((multiplier - 1) * 100);
    return {
        basePrice,
        adjustedPrice,
        adjustmentValue,
        adjustmentPercent: Math.round(adjustmentPercent * 100) / 100,
        multiplier,
        wasAdjusted: multiplier !== 1,
        adjustmentType: multiplier > 1 ? 'increase' : multiplier < 1 ? 'decrease' : 'none'
    };
}
/**
 * Calcula o multiplicador de preço baseado em feriados e finais de semana.
 * @param config - Configuração de preços (IConfigOption)
 * @param holidayConfig - Configuração de feriados e breakpoints
 * @param targetDate - Data para verificar (Date object ou string 'YYYY-MM-DD')
 * @returns multiplicador para aplicar ao preço base
 */
export function getHolidayMultiplicator(location, config, targetDate) {
    return getHolidayAdjustment(location, config, targetDate).multiplier;
}
//# sourceMappingURL=getHolidayValue.js.map