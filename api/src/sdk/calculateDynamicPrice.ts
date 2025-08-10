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
    product: IProduct;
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
    reservationDate,
    currentDate,
    weatherData,
    ticketsSold,
    totalCapacity,
    salesExpectationBreakpoints,
    location,
    userGender
  } = params;

  console.log('🔧 ============ CALCULANDO PREÇO DINÂMICO ============');
  console.log(`📦 Produto: ${product.name}`);
  console.log(`💰 Preço base: R$ ${product.base_price}`);
  console.log(`📅 Data reserva: ${reservationDate?.toISOString() || product.product_event_date?.toISOString() || 'não informada'}`);
  console.log(`📅 Data atual: ${currentDate?.toISOString() || 'não informada'}`);
  console.log(`🎫 Ingressos vendidos: ${ticketsSold || 0}/${totalCapacity || 0} (${ticketsSold && totalCapacity ? Math.round((ticketsSold/totalCapacity)*100) : 0}%)`);
  console.log(`📍 Localização: ${location ? JSON.stringify(location) : 'não informada'}`);
  console.log(`👤 Gênero usuário: ${userGender || 'não informado'}`);
  console.log(`🌤️ Dados meteorológicos: ${weatherData ? 'disponíveis' : 'não disponíveis'}`);
  if (weatherData) {
    console.log(`   - Hoje: ${weatherData.today.main} (${weatherData.today.temperature}°C)`);
    console.log(`   - Ontem: ${weatherData.yesterday.main} (${weatherData.yesterday.temperature}°C)`);
  }

  let currentPrice = product.base_price;
  const appliedMultipliers: PriceCalculationResult['appliedMultipliers'] = {};
  const adjustmentDetails: PriceCalculationResult['adjustmentDetails'] = {};
  const breakdown: PriceCalculationResult['breakdown'] = {
    base: currentPrice
  };

  console.log('\n🔄 Iniciando cálculos de ajustes...');

  // 1. Weather Adjustment
  console.log('\n1️⃣ === AJUSTE METEOROLÓGICO ===');
  if (product.price_setting.weather && weatherData) {
    console.log('🌤️ Configuração weather encontrada, aplicando ajuste...');
    console.log(`   Config: ${product.price_setting.weather.type} ${product.price_setting.weather.value}${product.price_setting.weather.type_unit}`);

    const weatherAdjustment = getWeatherAdjustment({
      today: weatherData.today,
      yesterday: weatherData.yesterday,
      config: product.price_setting.weather,
      basePrice: currentPrice
    });

    console.log(`   Resultado: R$ ${currentPrice} → R$ ${weatherAdjustment.adjustedPrice}`);
    console.log(`   Ajuste: ${weatherAdjustment.adjustmentValue >= 0 ? '+' : ''}R$ ${weatherAdjustment.adjustmentValue} (${weatherAdjustment.adjustmentPercent}%)`);
    console.log(`   Multiplicador: ${weatherAdjustment.multiplier}x`);
    console.log(`   Foi ajustado: ${weatherAdjustment.wasAdjusted ? 'SIM' : 'NÃO'}`);

    appliedMultipliers.weather = weatherAdjustment.multiplier;
    adjustmentDetails.weather = weatherAdjustment;
    currentPrice = weatherAdjustment.adjustedPrice;
    breakdown.afterWeather = currentPrice;
  } else {
    console.log('⏭️ Ajuste weather PULADO - configuração não encontrada ou dados meteorológicos indisponíveis');
  }

  // 2. Demand Adjustment (usando expectativa de vendas)
  console.log('\n2️⃣ === AJUSTE DE DEMANDA ===');
  if (product.price_setting.demand && salesExpectationBreakpoints && salesExpectationBreakpoints.length > 0 &&
      ticketsSold !== undefined && totalCapacity !== undefined && currentDate) {
    console.log('📈 Configuração demand encontrada, aplicando ajuste...');
    console.log(`   Config: ${product.price_setting.demand.type} ${product.price_setting.demand.value}${product.price_setting.demand.type_unit}`);
    console.log(`   Vendas: ${ticketsSold}/${totalCapacity} ingressos`);
    console.log(`   Breakpoints: ${salesExpectationBreakpoints.length} configurados`);

    const demandAdjustment = getDemandAdjustment(
      currentPrice,
      ticketsSold,
      totalCapacity,
      salesExpectationBreakpoints,
      currentDate
    );

    console.log(`   Resultado: R$ ${currentPrice} → R$ ${demandAdjustment.adjustedPrice}`);
    console.log(`   Ajuste: ${demandAdjustment.adjustmentValue >= 0 ? '+' : ''}R$ ${demandAdjustment.adjustmentValue} (${demandAdjustment.adjustmentPercent}%)`);
    console.log(`   Multiplicador: ${demandAdjustment.multiplier}x`);
    console.log(`   Foi ajustado: ${demandAdjustment.wasAdjusted ? 'SIM' : 'NÃO'}`);

    appliedMultipliers.demand = demandAdjustment.multiplier;
    adjustmentDetails.demand = demandAdjustment;
    currentPrice = demandAdjustment.adjustedPrice;
    breakdown.afterDemand = currentPrice;
  } else {
    console.log('⏭️ Ajuste demand PULADO - configuração não encontrada ou sem breakpoints');
  }

  // 3. Holiday Adjustment
  console.log('\n3️⃣ === AJUSTE DE FERIADOS ===');
  const eventDate = reservationDate || product.product_event_date;
  if (product.price_setting.holidays && eventDate) {
    console.log('🎉 Configuração holidays encontrada, aplicando ajuste...');
    console.log(`   Config: ${product.price_setting.holidays.type} ${product.price_setting.holidays.value}${product.price_setting.holidays.type_unit}`);

    const holidayAdjustment = getHolidayAdjustment(
      {
        country: location?.country ?? 'Rio de Janeiro',
        state: location?.state ?? 'Rio de Janeiro',
        city: location?.city ?? 'Rio de Janeiro'
      },
      product.price_setting.holidays,
      eventDate,
      currentPrice
    );

    console.log(`   Resultado: R$ ${currentPrice} → R$ ${holidayAdjustment.adjustedPrice}`);
    console.log(`   Ajuste: ${holidayAdjustment.adjustmentValue >= 0 ? '+' : ''}R$ ${holidayAdjustment.adjustmentValue} (${holidayAdjustment.adjustmentPercent}%)`);
    console.log(`   Multiplicador: ${holidayAdjustment.multiplier}x`);
    console.log(`   Foi ajustado: ${holidayAdjustment.wasAdjusted ? 'SIM' : 'NÃO'}`);

    appliedMultipliers.holidays = holidayAdjustment.multiplier;
    adjustmentDetails.holidays = holidayAdjustment;
    currentPrice = holidayAdjustment.adjustedPrice;
    breakdown.afterHolidays = currentPrice;
  } else {
    console.log('⏭️ Ajuste holidays PULADO - configuração não encontrada');
  }

  // 4. Season Adjustment
  console.log('\n4️⃣ === AJUSTE SAZONAL ===');
  if (product.price_setting.is_season_enabled && product.price_setting.season_config && eventDate) {
    console.log('🌱 Configuração season encontrada, aplicando ajuste...');
    console.log(`   Config: ${product.price_setting.season_config.type} ${product.price_setting.season_config.value}${product.price_setting.season_config.type_unit}`);
    console.log(`   Estações ativas: ${product.price_setting.season_config.seasons.join(', ')}`);

    const seasonAdjustment = getSeasonAdjustment(
      product.price_setting.season_config,
      eventDate,
      currentPrice
    );

    console.log(`   Resultado: R$ ${currentPrice} → R$ ${seasonAdjustment.adjustedPrice}`);
    console.log(`   Ajuste: ${seasonAdjustment.adjustmentValue >= 0 ? '+' : ''}R$ ${seasonAdjustment.adjustmentValue} (${seasonAdjustment.adjustmentPercent}%)`);
    console.log(`   Multiplicador: ${seasonAdjustment.multiplier}x`);
    console.log(`   Foi ajustado: ${seasonAdjustment.wasAdjusted ? 'SIM' : 'NÃO'}`);

    appliedMultipliers.season = seasonAdjustment.multiplier;
    adjustmentDetails.season = seasonAdjustment;
    currentPrice = seasonAdjustment.adjustedPrice;
    breakdown.afterSeason = currentPrice;
  } else {
    console.log('⏭️ Ajuste season PULADO - não habilitado ou configuração não encontrada');
  }

  // 5. Peak Hours Adjustment
  console.log('\n5️⃣ === AJUSTE HORÁRIO DE PICO ===');
  if (product.price_setting.is_peak_hours_enabled && product.price_setting.peak_hours && eventDate) {
    console.log('⏰ Configuração peak hours encontrada, aplicando ajuste...');
    console.log(`   Config: ${product.price_setting.peak_hours.type} ${product.price_setting.peak_hours.value}${product.price_setting.peak_hours.type_unit}`);
    console.log(`   Horário geral: ${product.price_setting.peak_hours.peak_hours.start} - ${product.price_setting.peak_hours.peak_hours.end}`);
    console.log(`   Dias especiais: ${product.price_setting.peak_hours.peak_days?.length || 0} configurados`);

    const peakHoursAdjustment = getPeakTimeAdjustment(
      product.price_setting.peak_hours,
      eventDate,
      currentPrice
    );

    console.log(`   Resultado: R$ ${currentPrice} → R$ ${peakHoursAdjustment.adjustedPrice}`);
    console.log(`   Ajuste: ${peakHoursAdjustment.adjustmentValue >= 0 ? '+' : ''}R$ ${peakHoursAdjustment.adjustmentValue} (${peakHoursAdjustment.adjustmentPercent}%)`);
    console.log(`   Multiplicador: ${peakHoursAdjustment.multiplier}x`);
    console.log(`   Foi ajustado: ${peakHoursAdjustment.wasAdjusted ? 'SIM' : 'NÃO'}`);

    appliedMultipliers.peakHours = peakHoursAdjustment.multiplier;
    adjustmentDetails.peakHours = peakHoursAdjustment;
    currentPrice = peakHoursAdjustment.adjustedPrice;
    breakdown.afterPeakHours = currentPrice;
  } else {
    console.log('⏭️ Ajuste peak hours PULADO - não habilitado ou configuração não encontrada');
  }

  // 6. Time Config Adjustment (se habilitado)
  console.log('\n6️⃣ === AJUSTE DE CONFIGURAÇÃO TEMPORAL ===');
  if (product.price_setting.is_time_enabled && product.price_setting.time_config && eventDate) {
    console.log('🕐 Configuração time config encontrada, aplicando ajuste...');
    console.log(`   Config: ${product.price_setting.time_config.type} ${product.price_setting.time_config.value}${product.price_setting.time_config.type_unit}`);

    const timeConfigAdjustment = getPeakTimeAdjustment(
      product.price_setting.time_config,
      eventDate,
      currentPrice
    );

    console.log(`   Resultado: R$ ${currentPrice} → R$ ${timeConfigAdjustment.adjustedPrice}`);
    console.log(`   Ajuste: ${timeConfigAdjustment.adjustmentValue >= 0 ? '+' : ''}R$ ${timeConfigAdjustment.adjustmentValue} (${timeConfigAdjustment.adjustmentPercent}%)`);
    console.log(`   Multiplicador: ${timeConfigAdjustment.multiplier}x`);
    console.log(`   Foi ajustado: ${timeConfigAdjustment.wasAdjusted ? 'SIM' : 'NÃO'}`);

    appliedMultipliers.timeConfig = timeConfigAdjustment.multiplier;
    adjustmentDetails.timeConfig = timeConfigAdjustment;
    currentPrice = timeConfigAdjustment.adjustedPrice;
    breakdown.afterTimeConfig = currentPrice;
  } else {
    console.log('⏭️ Ajuste time config PULADO - não habilitado ou configuração não encontrada');
  }

  // 7. Gender Adjustment
  console.log('\n7️⃣ === AJUSTE DE GÊNERO ===');
  if (product.price_setting.gender && userGender) {
    console.log('👤 Configuração gender encontrada, aplicando ajuste...');
    console.log(`   Config: ${product.price_setting.gender.type} ${product.price_setting.gender.value}${product.price_setting.gender.type_unit}`);
    console.log(`   Gênero do usuário: ${userGender}`);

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

    console.log(`   Resultado: R$ ${currentPrice} → R$ ${genderAdjustedPrice}`);
    console.log(`   Ajuste: ${genderAdjustmentValue >= 0 ? '+' : ''}R$ ${genderAdjustmentValue} (${genderAdjustmentPercent}%)`);
    console.log(`   Multiplicador: ${genderMultiplier}x`);
    console.log(`   Foi ajustado: ${genderAdjustment.wasAdjusted ? 'SIM' : 'NÃO'}`);

    appliedMultipliers.gender = genderMultiplier;
    adjustmentDetails.gender = genderAdjustment;
    currentPrice = genderAdjustedPrice;
    breakdown.afterGender = currentPrice;
  } else {
    console.log('⏭️ Ajuste gender PULADO - configuração não encontrada ou gênero não informado');
  }

  // Calcular valores totais de ajuste
  const totalAdjustmentValue = currentPrice - product.base_price;
  const totalAdjustmentPercent = product.base_price > 0 ?
    ((currentPrice - product.base_price) / product.base_price) * 100 : 0;

  console.log('\n📊 ============ RESULTADO FINAL ============');
  console.log(`💰 Preço original: R$ ${product.base_price}`);
  console.log(`💰 Preço final: R$ ${Math.round(currentPrice * 100) / 100}`);
  console.log(`📈 Ajuste total: ${totalAdjustmentValue >= 0 ? '+' : ''}R$ ${Math.round(totalAdjustmentValue * 100) / 100} (${Math.round(totalAdjustmentPercent * 100) / 100}%)`);

  console.log('\n🔢 Multiplicadores aplicados:');
  Object.entries(appliedMultipliers).forEach(([key, value]) => {
    console.log(`   ${key}: ${value}x`);
  });

  console.log('\n📋 Breakdown de preços:');
  Object.entries(breakdown).forEach(([key, value]) => {
    console.log(`   ${key}: R$ ${value}`);
  });

  console.log('🏁 ============ FIM DO CÁLCULO ============\n');

  return {
    product,
    originalPrice: product.base_price,
    finalPrice: Math.round(currentPrice * 100) / 100, // Arredondar para 2 casas decimais
    totalAdjustmentValue: Math.round(totalAdjustmentValue * 100) / 100,
    totalAdjustmentPercent: Math.round(totalAdjustmentPercent * 100) / 100,
    appliedMultipliers,
    adjustmentDetails,
    breakdown,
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
