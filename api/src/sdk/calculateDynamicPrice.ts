import { IProduct } from '../interfaces/IProduct.js';
import { ProcessedForecastItem } from '../interfaces/IWeather.js';
import { getDemandAdjustment, ISalesExpectationBreakpoint } from './getDemandValue.js';
import { getHolidayAdjustment } from './getHolidayValue.js';
import { getSeasonAdjustment } from './getSeasonValue.js';
import { getWeatherAdjustment } from './getWeatherValue.js';
import { getPeakTimeAdjustment } from './getPeakTimeValue.js';
import { PriceAdjustmentResult } from './interfaces/PriceAdjustmentResult.js';

export interface DynamicPriceParams {
  product: IProduct;
  reservationDate?: Date;
  currentDate?: Date;
  weatherData?: {
    today: ProcessedForecastItem;
    yesterday: ProcessedForecastItem;
  };
  // Parâmetros para demanda
  ticketsSold?: number;
  totalCapacity?: number;
  salesExpectationBreakpoints?: ISalesExpectationBreakpoint[];
  // Localização para feriados
  location?: {
    country?: string;
    state?: string;
    city?: string;
  };
  userGender?: 'male' | 'female' | 'other';
}

export interface PriceCalculationResult {
  originalPrice: number;
  finalPrice: number;
  totalAdjustmentValue: number;
  totalAdjustmentPercent: number;
  appliedMultipliers: {
    weather?: number;
    demand?: number;
    holidays?: number;
    season?: number;
    peakHours?: number;
    timeConfig?: number;
    gender?: number;
  };
  adjustmentDetails: {
    weather?: PriceAdjustmentResult;
    demand?: PriceAdjustmentResult;
    holidays?: PriceAdjustmentResult;
    season?: PriceAdjustmentResult;
    peakHours?: PriceAdjustmentResult;
    timeConfig?: PriceAdjustmentResult;
    gender?: PriceAdjustmentResult;
  };
  breakdown: {
    base: number;
    afterWeather?: number;
    afterDemand?: number;
    afterHolidays?: number;
    afterSeason?: number;
    afterPeakHours?: number;
    afterTimeConfig?: number;
    afterGender?: number;
  };
}

/**
 * Calcula o preço dinâmico de um produto aplicando todos os multiplicadores disponíveis
 * @param params - Parâmetros para cálculo do preço dinâmico
 * @returns Resultado detalhado do cálculo de preço
 */
export function calculateDynamicPrice(params: DynamicPriceParams): PriceCalculationResult {
  const {
    product,
    reservationDate = new Date(),
    currentDate = new Date(),
    weatherData,
    ticketsSold = 0,
    totalCapacity = 100,
    salesExpectationBreakpoints = [],
    location = { country: 'BR' },
    userGender
  } = params;

  let currentPrice = product.base_price;
  const appliedMultipliers: PriceCalculationResult['appliedMultipliers'] = {};
  const adjustmentDetails: PriceCalculationResult['adjustmentDetails'] = {};
  const breakdown: PriceCalculationResult['breakdown'] = {
    base: currentPrice
  };

  // 1. Weather Adjustment
  if (product.price_setting.weather && weatherData) {
    const weatherAdjustment = getWeatherAdjustment({
      today: weatherData.today,
      yesterday: weatherData.yesterday,
      config: product.price_setting.weather,
      basePrice: currentPrice
    });
    appliedMultipliers.weather = weatherAdjustment.multiplier;
    adjustmentDetails.weather = weatherAdjustment;
    currentPrice = weatherAdjustment.adjustedPrice;
    breakdown.afterWeather = currentPrice;
  }

  // 2. Demand Adjustment (usando expectativa de vendas)
  if (product.price_setting.demand && salesExpectationBreakpoints.length > 0) {
    const demandAdjustment = getDemandAdjustment(
      currentPrice,
      ticketsSold,
      totalCapacity,
      salesExpectationBreakpoints,
      currentDate
    );
    appliedMultipliers.demand = demandAdjustment.multiplier;
    adjustmentDetails.demand = demandAdjustment;
    currentPrice = demandAdjustment.adjustedPrice;
    breakdown.afterDemand = currentPrice;
  }

  // 3. Holiday Adjustment
  if (product.price_setting.holidays) {
    const holidayAdjustment = getHolidayAdjustment(
      location,
      product.price_setting.holidays,
      reservationDate,
      currentPrice
    );
    appliedMultipliers.holidays = holidayAdjustment.multiplier;
    adjustmentDetails.holidays = holidayAdjustment;
    currentPrice = holidayAdjustment.adjustedPrice;
    breakdown.afterHolidays = currentPrice;
  }

  // 4. Season Adjustment
  if (product.price_setting.is_season_enabled && product.price_setting.season_config) {
    const seasonAdjustment = getSeasonAdjustment(
      product.price_setting.season_config,
      reservationDate,
      currentPrice
    );
    appliedMultipliers.season = seasonAdjustment.multiplier;
    adjustmentDetails.season = seasonAdjustment;
    currentPrice = seasonAdjustment.adjustedPrice;
    breakdown.afterSeason = currentPrice;
  }

  // 5. Peak Hours Adjustment
  if (product.price_setting.is_peak_hours_enabled && product.price_setting.peak_hours) {
    const peakHoursAdjustment = getPeakTimeAdjustment(
      product.price_setting.peak_hours,
      reservationDate,
      currentPrice
    );
    appliedMultipliers.peakHours = peakHoursAdjustment.multiplier;
    adjustmentDetails.peakHours = peakHoursAdjustment;
    currentPrice = peakHoursAdjustment.adjustedPrice;
    breakdown.afterPeakHours = currentPrice;
  }

  // 6. Time Config Adjustment (se habilitado)
  if (product.price_setting.is_time_enabled && product.price_setting.time_config) {
    const timeConfigAdjustment = getPeakTimeAdjustment(
      product.price_setting.time_config,
      reservationDate,
      currentPrice
    );
    appliedMultipliers.timeConfig = timeConfigAdjustment.multiplier;
    adjustmentDetails.timeConfig = timeConfigAdjustment;
    currentPrice = timeConfigAdjustment.adjustedPrice;
    breakdown.afterTimeConfig = currentPrice;
  }

  // 7. Gender Adjustment
  if (product.price_setting.gender && userGender) {
    const genderConfig = product.price_setting.gender;
    let genderMultiplier = 1;

    // Aplicar desconto/aumento baseado no gênero (exemplo de lógica)
    if (genderConfig.type === 'decrease') {
      genderMultiplier = 1 - (genderConfig.value / 100);
    } else {
      genderMultiplier = 1 + (genderConfig.value / 100);
    }

    const genderAdjustedPrice = currentPrice * genderMultiplier;
    const genderAdjustmentValue = genderAdjustedPrice - currentPrice;
    const genderAdjustmentPercent = ((genderMultiplier - 1) * 100);

    const genderAdjustment: PriceAdjustmentResult = {
      basePrice: currentPrice,
      adjustedPrice: genderAdjustedPrice,
      adjustmentValue: genderAdjustmentValue,
      adjustmentPercent: Math.round(genderAdjustmentPercent * 100) / 100,
      multiplier: genderMultiplier,
      wasAdjusted: genderMultiplier !== 1,
      adjustmentType: genderMultiplier > 1 ? 'increase' : genderMultiplier < 1 ? 'decrease' : 'none'
    };

    appliedMultipliers.gender = genderMultiplier;
    adjustmentDetails.gender = genderAdjustment;
    currentPrice = genderAdjustedPrice;
    breakdown.afterGender = currentPrice;
  }

  // Calcular valores totais de ajuste
  const totalAdjustmentValue = currentPrice - product.base_price;
  const totalAdjustmentPercent = product.base_price > 0 ?
    ((currentPrice - product.base_price) / product.base_price) * 100 : 0;

  return {
    originalPrice: product.base_price,
    finalPrice: Math.round(currentPrice * 100) / 100, // Arredondar para 2 casas decimais
    totalAdjustmentValue: Math.round(totalAdjustmentValue * 100) / 100,
    totalAdjustmentPercent: Math.round(totalAdjustmentPercent * 100) / 100,
    appliedMultipliers,
    adjustmentDetails,
    breakdown
  };
}

/**
 * Função simplificada para calcular apenas o preço final
 * @param params - Parâmetros para cálculo do preço dinâmico
 * @returns Preço final calculado
 */
export function calculateFinalPrice(params: DynamicPriceParams): number {
  return calculateDynamicPrice(params).finalPrice;
}

/**
 * Função para obter apenas os multiplicadores aplicados
 * @param params - Parâmetros para cálculo do preço dinâmico
 * @returns Multiplicadores aplicados
 */
export function getAppliedMultipliers(params: DynamicPriceParams): PriceCalculationResult['appliedMultipliers'] {
  return calculateDynamicPrice(params).appliedMultipliers;
}

/**
 * Função para validar se um produto tem configurações de preço dinâmico
 * @param product - Produto para validar
 * @returns True se o produto tem pelo menos uma configuração de preço dinâmico ativa
 */
export function hasDynamicPricing(product: IProduct): boolean {
  const settings = product.price_setting;

  return !!(
    settings.weather ||
    settings.demand ||
    settings.holidays ||
    settings.gender ||
    (settings.is_season_enabled && settings.season_config) ||
    (settings.is_peak_hours_enabled && settings.peak_hours) ||
    (settings.is_time_enabled && settings.time_config)
  );
}
