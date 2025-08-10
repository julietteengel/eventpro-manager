import { applyAdjustment } from './utils.js';
import { IPeakHoursConfig } from '../interfaces/IProduct.js';

/**
 * Retorna o multiplicador de preço para horários de pico.
 * @param config - Configuração de horários de pico (IPeakHoursConfig)
 * @param date - Data/hora da reserva (Date)
 * @returns multiplicador para aplicar ao preço base
 */
export function getPeakTimeMultiplicator(
  config: IPeakHoursConfig,
  date: Date,
  basePrice: number
): number {
  if (!config || !config.peak_days || config.peak_days.length === 0) return basePrice;

  const dayOfWeek = date.toLocaleString('en-US', { weekday: 'long' }).toLowerCase();

  // Verifica se o dia está nos dias de pico
  const peakDay = config.peak_days.find(
    d => d.day?.toLowerCase?.() === dayOfWeek
  );

  if (!peakDay || !peakDay.hours || peakDay.hours.length === 0) return basePrice;

  const currentTime = date.toTimeString().slice(0, 5); // "HH:mm"

  // Verifica se está dentro de algum horário de pico
  const isPeakHour = peakDay.hours.some(({ start, end }) => {
    return currentTime >= start && currentTime <= end;
  });

  if (!isPeakHour) return basePrice;

  // Aplica ajuste conforme configuração
  const { type, value, type_unit } = config;
  return applyAdjustment(basePrice, type, value, type_unit);
}