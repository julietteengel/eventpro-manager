import { ISeasonConfig } from '../interfaces/IProduct.js';
import { applyAdjustment } from './utils.js';
import { PriceAdjustmentResult } from './interfaces/PriceAdjustmentResult.js';

/**
 * Determina a estação do ano baseada na data
 * @param date - Data para determinar a estação
 * @returns A estação correspondente à data
 */
export function getCurrentSeason(date: Date = new Date()): 'spring' | 'summer' | 'autumn' | 'winter' {
  const month = date.getMonth() + 1; // getMonth() retorna 0-11, então somamos 1

  if (month >= 3 && month <= 5) {
    return 'spring'; // Março, Abril, Maio
  } else if (month >= 6 && month <= 8) {
    return 'summer'; // Junho, Julho, Agosto
  } else if (month >= 9 && month <= 11) {
    return 'autumn'; // Setembro, Outubro, Novembro
  } else {
    return 'winter'; // Dezembro, Janeiro, Fevereiro
  }
}

/**
 * Calcula os detalhes do ajuste de preço baseado na configuração sazonal
 * @param seasonConfig - Configuração sazonal do produto
 * @param currentDate - Data atual (opcional, usa data atual se não fornecida)
 * @param basePrice - Preço base para cálculo (opcional, padrão 100)
 * @returns detalhes do ajuste de preço aplicado
 */
export function getSeasonAdjustment(
  seasonConfig: ISeasonConfig,
  currentDate: Date = new Date(),
  basePrice: number = 100
): PriceAdjustmentResult {
  if (!seasonConfig || !seasonConfig.seasons || seasonConfig.seasons.length === 0) {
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

  const currentSeason = getCurrentSeason(currentDate);

  let multiplier = 1.0;
  if (!seasonConfig.seasons.includes(currentSeason)) {
    const adjustedPrice = basePrice * multiplier;
    return {
      basePrice,
      adjustedPrice,
      adjustmentValue: 0,
      adjustmentPercent: 0,
      multiplier,
      wasAdjusted: false,
      adjustmentType: 'none'
    };
  }

  multiplier = applyAdjustment(multiplier, seasonConfig.type, seasonConfig.value, seasonConfig.type_unit);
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
 * Calcula o multiplicador de preço baseado na configuração sazonal
 * @param seasonConfig - Configuração sazonal do produto
 * @param currentDate - Data atual (opcional, usa data atual se não fornecida)
 * @returns Multiplicador de preço (1.0 = sem alteração)
 */
export function getSeasonMultiplicator(
  seasonConfig: ISeasonConfig,
  currentDate: Date = new Date()
): number {
  return getSeasonAdjustment(seasonConfig, currentDate).multiplier;
}

/**
 * Função auxiliar para obter informações sobre quando a próxima mudança sazonal ocorrerá
 * @param currentDate - Data atual
 * @returns Informações sobre a próxima estação
 */
export function getNextSeasonInfo(currentDate: Date = new Date()): {
  nextSeason: 'spring' | 'summer' | 'autumn' | 'winter';
  daysUntilChange: number;
  changeDate: Date;
} {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth() + 1;
  const day = currentDate.getDate();

  let nextSeasonDate: Date;
  let nextSeason: 'spring' | 'summer' | 'autumn' | 'winter';

  if (month < 3 || (month === 2 && day < 21)) {
    // Ainda no inverno, próxima é primavera
    nextSeasonDate = new Date(year, 2, 21); // 21 de março
    nextSeason = 'spring';
  } else if (month < 6 || (month === 5 && day < 21)) {
    // Primavera, próxima é verão
    nextSeasonDate = new Date(year, 5, 21); // 21 de junho
    nextSeason = 'summer';
  } else if (month < 9 || (month === 8 && day < 21)) {
    // Verão, próxima é outono
    nextSeasonDate = new Date(year, 8, 21); // 21 de setembro
    nextSeason = 'autumn';
  } else if (month < 12 || (month === 11 && day < 21)) {
    // Outono, próxima é inverno
    nextSeasonDate = new Date(year, 11, 21); // 21 de dezembro
    nextSeason = 'winter';
  } else {
    // Dezembro após dia 21, próxima é primavera do próximo ano
    nextSeasonDate = new Date(year + 1, 2, 21); // 21 de março do próximo ano
    nextSeason = 'spring';
  }

  // Se a data já passou este ano, vai para o próximo ano
  if (nextSeasonDate < currentDate) {
    if (nextSeason === 'spring') {
      nextSeasonDate = new Date(year + 1, 2, 21);
    } else if (nextSeason === 'summer') {
      nextSeasonDate = new Date(year + 1, 5, 21);
    } else if (nextSeason === 'autumn') {
      nextSeasonDate = new Date(year + 1, 8, 21);
    } else {
      nextSeasonDate = new Date(year + 1, 11, 21);
    }
  }

  const daysUntilChange = Math.ceil((nextSeasonDate.getTime() - currentDate.getTime()) / (1000 * 60 * 60 * 24));

  return {
    nextSeason,
    daysUntilChange,
    changeDate: nextSeasonDate
  };
}
