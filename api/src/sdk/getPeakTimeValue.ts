import { applyAdjustment } from './utils.js';
import { IPeakHoursConfig } from '../interfaces/IProduct.js';
import { PriceAdjustmentResult } from './interfaces/PriceAdjustmentResult.js';

/**
 * Calcula os detalhes do ajuste de preço para horários de pico.
 * @param config - Configuração de horários de pico (IPeakHoursConfig)
 * @param date - Data/hora da reserva (Date)
 * @param basePrice - Preço base para cálculo (padrão 100)
 * @returns detalhes do ajuste de preço aplicado
 */
export function getPeakTimeAdjustment(
  config: IPeakHoursConfig,
  date: Date,
  basePrice: number = 100
): PriceAdjustmentResult {
  if (!config || !config.peak_days || config.peak_days.length === 0) {
    return {
      basePrice,
      adjustedPrice: basePrice,
      adjustmentValue: 0,
      adjustmentPercent: 0,
      multiplier: 1.0,
      wasAdjusted: false,
      adjustmentType: 'none'
    };
  }

  const dayOfWeek = date.toLocaleString('en-US', { weekday: 'long' }).toLowerCase();

  // Verifica se o dia está nos dias de pico
  const peakDay = config.peak_days.find(
    d => d.day?.toLowerCase?.() === dayOfWeek
  );

  if (!peakDay || !peakDay.hours || peakDay.hours.length === 0) {
    return {
      basePrice,
      adjustedPrice: basePrice,
      adjustmentValue: 0,
      adjustmentPercent: 0,
      multiplier: 1.0,
      wasAdjusted: false,
      adjustmentType: 'none'
    };
  }

  const currentTime = date.toTimeString().slice(0, 5); // "HH:mm"

  // Verifica se está dentro de algum horário de pico
  const isPeakHour = peakDay.hours.some(({ start, end }) => {
    return currentTime >= start && currentTime <= end;
  });

  if (!isPeakHour) {
    return {
      basePrice,
      adjustedPrice: basePrice,
      adjustmentValue: 0,
      adjustmentPercent: 0,
      multiplier: 1.0,
      wasAdjusted: false,
      adjustmentType: 'none'
    };
  }

  // Aplica ajuste conforme configuração
  const { type, value, type_unit } = config;
  const adjustedPrice = applyAdjustment(basePrice, type, value, type_unit);
  const adjustmentValue = adjustedPrice - basePrice;
  const multiplier = basePrice > 0 ? adjustedPrice / basePrice : 1;
  const adjustmentPercent = ((multiplier - 1) * 100);

  return {
    basePrice,
    adjustedPrice,
    adjustmentValue,
    adjustmentPercent: Math.round(adjustmentPercent * 100) / 100,
    multiplier,
    wasAdjusted: true,
    adjustmentType: multiplier > 1 ? 'increase' : multiplier < 1 ? 'decrease' : 'none'
  };
}

/**
 * Retorna o multiplicador de preço para horários de pico.
 * @param config - Configuração de horários de pico (IPeakHoursConfig)
 * @param date - Data/hora da reserva (Date)
 * @param basePrice - Preço base do produto
 * @returns preço ajustado aplicado
 */
export function getPeakTimeMultiplicator(
  config: IPeakHoursConfig,
  date: Date,
  basePrice: number
): number {
  return getPeakTimeAdjustment(config, date, basePrice).adjustedPrice;
}

/**
 * Retorna apenas o multiplicador de horários de pico (sem aplicar ao preço)
 * @param config - Configuração de horários de pico
 * @param date - Data/hora da reserva
 * @returns multiplicador (1.0 = sem alteração)
 */
export function getPeakTimeMultiplier(
  config: IPeakHoursConfig,
  date: Date
): number {
  return getPeakTimeAdjustment(config, date).multiplier;
}