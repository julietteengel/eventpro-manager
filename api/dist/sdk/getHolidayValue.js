import Holidays from 'date-holidays';
import { applyAdjustment } from './utils.js';
/**
 * Calcula o multiplicador de preço baseado em feriados e finais de semana.
 * @param config - Configuração de preços (IConfigOption)
 * @param holidayConfig - Configuração de feriados e breakpoints
 * @param targetDate - Data para verificar (Date object ou string 'YYYY-MM-DD')
 * @returns multiplicador para aplicar ao preço base
 */
export function getHolidayMultiplicator(location, config, targetDate) {
    const hd = new Holidays(location.country ?? 'BR', location.state ?? '');
    const date = typeof targetDate === 'string' ? new Date(targetDate) : targetDate;
    const isHoliday = hd.isHoliday(date);
    const isWeekend = date.getDay() === 0 || date.getDay() === 6;
    let multiplicator = 1;
    if (isHoliday || isWeekend)
        return multiplicator = applyAdjustment(multiplicator, config.type, config.value, config.type_unit);
    return 0;
}
//# sourceMappingURL=getHolidayValue.js.map