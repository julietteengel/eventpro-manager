import { IConfigOption } from '../interfaces/IProduct.js';
import { IPeakHoursConfig } from '../interfaces/IProduct.js';

export interface IPeakHoursBreakpoint {
  dayOfWeek: number; // 0-6 (domingo a sábado)
  timeRanges: Array<{
    start: string; // "08:00"
    end: string;   // "18:00"
  }>;
  multiplicator: number;
}

/**
 * Calcula o multiplicador de preço baseado em horários de pico por dia da semana.
 * @param config - Configuração de preços (IConfigOption)
 * @param peakHoursConfig - Configuração de horários de pico
 * @param targetDateTime - Data e hora para verificar (Date object ou string ISO)
 * @returns multiplicador para aplicar ao preço base
 */
export function getPeakHoursMultiplicator(
  config: IConfigOption,
  peakHoursConfig: IPeakHoursConfig,
  targetDateTime: Date | string
): number {
  // Converte string para Date se necessário
  const dateTime = typeof targetDateTime === 'string' ? new Date(targetDateTime) : targetDateTime;

  // Obtém o dia da semana (0 = domingo, 1 = segunda, ..., 6 = sábado)
  const dayOfWeek = dateTime.getDay();

  // Obtém a hora no formato HH:mm
  const currentTime = dateTime.toTimeString().substring(0, 5); // "HH:mm"

  // Mapeamento de números para nomes dos dias
  const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const dayName = dayNames[dayOfWeek] as keyof typeof peakHoursConfig.peak_days;

  // Verifica se há configuração para este dia da semana
  const dayConfig = peakHoursConfig.peak_days[dayName];

  if (!dayConfig || dayConfig.length === 0) {
    // Não há horários de pico configurados para este dia
    return 1;
  }

  // Verifica se a hora atual está dentro de algum horário de pico
  let isPeakHour = false;

  for (const timeRange of dayConfig) {
    if (isTimeInRange(currentTime, timeRange.start, timeRange.end)) {
      isPeakHour = true;
      break;
    }
  }

  if (!isPeakHour) {
    // Não está em horário de pico
    return 1;
  }

  // Está em horário de pico, aplica o multiplicador baseado na configuração
  let multiplicator = 1;

  if (config.type === 'increase') {
    if (config.type_unit === '%') {
      multiplicator = 1 + (peakHoursConfig.value / 100);
    } else if (config.type_unit === 'unit') {
      multiplicator = 1 + (peakHoursConfig.value / 100); // Assumindo que unit é tratado como porcentagem
    }
  } else if (config.type === 'decrease') {
    if (config.type_unit === '%') {
      multiplicator = 1 - (peakHoursConfig.value / 100);
    } else if (config.type_unit === 'unit') {
      multiplicator = 1 - (peakHoursConfig.value / 100);
    }
  }

  // Garante que o multiplicador não seja negativo
  return Math.max(0, multiplicator);
}

/**
 * Função auxiliar para verificar se um horário está dentro de um intervalo
 */
function isTimeInRange(currentTime: string, startTime: string, endTime: string): boolean {
  const current = timeToMinutes(currentTime);
  const start = timeToMinutes(startTime);
  const end = timeToMinutes(endTime);

  // Trata casos onde o horário de fim é no dia seguinte (ex: 22:00 - 02:00)
  if (end < start) {
    // Horário que passa da meia-noite
    return current >= start || current <= end;
  } else {
    // Horário normal no mesmo dia
    return current >= start && current <= end;
  }
}

/**
 * Converte horário "HH:mm" para minutos desde meia-noite
 */
function timeToMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

/**
 * Função auxiliar para verificar se um horário é horário de pico
 */
export function isPeakHour(
  peakHoursConfig: IPeakHoursConfig,
  targetDateTime: Date | string
): boolean {
  const dateTime = typeof targetDateTime === 'string' ? new Date(targetDateTime) : targetDateTime;
  const dayOfWeek = dateTime.getDay();
  const currentTime = dateTime.toTimeString().substring(0, 5);

  const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const dayName = dayNames[dayOfWeek] as keyof typeof peakHoursConfig.peak_days;

  const dayConfig = peakHoursConfig.peak_days[dayName];

  if (!dayConfig || dayConfig.length === 0) {
    return false;
  }

  for (const timeRange of dayConfig) {
    if (isTimeInRange(currentTime, timeRange.start, timeRange.end)) {
      return true;
    }
  }

  return false;
}

/**
 * Função auxiliar para criar uma configuração de exemplo de horários de pico
 */
export function createSamplePeakHoursConfig(): IPeakHoursConfig {
  return {
    type: "increase",
    value: 30, // 30% de aumento
    type_unit: "%",
    peak_days: {
      monday: [
        { start: "08:00", end: "10:00" }, // Rush da manhã
        { start: "17:00", end: "19:00" }  // Rush da tarde
      ],
      tuesday: [
        { start: "08:00", end: "10:00" },
        { start: "17:00", end: "19:00" }
      ],
      wednesday: [
        { start: "08:00", end: "10:00" },
        { start: "17:00", end: "19:00" }
      ],
      thursday: [
        { start: "08:00", end: "10:00" },
        { start: "17:00", end: "19:00" }
      ],
      friday: [
        { start: "08:00", end: "10:00" },
        { start: "17:00", end: "20:00" }  // Sexta-feira rush mais longo
      ],
      saturday: [
        { start: "10:00", end: "14:00" }, // Sábado de manhã/tarde
        { start: "20:00", end: "23:00" }  // Sábado à noite
      ],
      sunday: [
        { start: "18:00", end: "22:00" }  // Domingo à noite
      ]
    }
  };
}

/**
 * Função para obter os próximos horários de pico de um dia específico
 */
export function getNextPeakHours(
  peakHoursConfig: IPeakHoursConfig,
  targetDate: Date | string
): Array<{ start: string; end: string; }> {
  const date = typeof targetDate === 'string' ? new Date(targetDate) : targetDate;
  const dayOfWeek = date.getDay();

  const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const dayName = dayNames[dayOfWeek] as keyof typeof peakHoursConfig.peak_days;

  return peakHoursConfig.peak_days[dayName] || [];
}
