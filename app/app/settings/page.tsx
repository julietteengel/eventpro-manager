'use client';

import { useState } from 'react';
import {
  Settings,
  Cloud,
  TrendingUp,
  Calendar,
  Users,
  Clock,
  Save,
  RotateCcw,
  Power
} from 'lucide-react';

interface PeakHours {
  start: string;
  end: string;
}

interface ConfigItem {
  type: string;
  value: number;
  type_unit: string;
  peak_hours?: PeakHours;
}

interface PriceSettings {
  weather: ConfigItem;
  demand: ConfigItem;
  holidays: ConfigItem;
  gender: ConfigItem;
  is_peak_hours_enabled: boolean;
  peak_hours: ConfigItem;
  is_time_enabled: boolean;
  time_config: ConfigItem;
}

export default function SettingsPage() {
  const [priceSettings, setPriceSettings] = useState<PriceSettings>({
    weather: {
      type: 'percentage',
      value: 10,
      type_unit: '%'
    },
    demand: {
      type: 'percentage',
      value: 15,
      type_unit: '%'
    },
    holidays: {
      type: 'percentage',
      value: 25,
      type_unit: '%'
    },
    gender: {
      type: 'percentage',
      value: 5,
      type_unit: '%'
    },
    is_peak_hours_enabled: false,
    peak_hours: {
      type: 'percentage',
      value: 20,
      type_unit: '%',
      peak_hours: {
        start: '18:00',
        end: '22:00'
      }
    },
    is_time_enabled: false,
    time_config: {
      type: 'percentage',
      value: 30,
      type_unit: '%',
      peak_hours: {
        start: '19:00',
        end: '23:00'
      }
    }
  });

  const updateConfigItem = (key: keyof PriceSettings, field: string, value: any) => {
    setPriceSettings(prev => ({
      ...prev,
      [key]: typeof prev[key] === 'object' && prev[key] !== null && !Array.isArray(prev[key])
        ? { ...prev[key], [field]: value }
        : value
    }));
  };

  const updatePeakHours = (configKey: 'peak_hours' | 'time_config', timeKey: 'start' | 'end', value: string) => {
    setPriceSettings(prev => ({
      ...prev,
      [configKey]: {
        ...prev[configKey],
        peak_hours: {
          ...prev[configKey].peak_hours!,
          [timeKey]: value
        }
      }
    }));
  };

  const resetToDefaults = () => {
    setPriceSettings({
      weather: { type: 'percentage', value: 10, type_unit: '%' },
      demand: { type: 'percentage', value: 15, type_unit: '%' },
      holidays: { type: 'percentage', value: 25, type_unit: '%' },
      gender: { type: 'percentage', value: 5, type_unit: '%' },
      is_peak_hours_enabled: false,
      peak_hours: {
        type: 'percentage',
        value: 20,
        type_unit: '%',
        peak_hours: { start: '18:00', end: '22:00' }
      },
      is_time_enabled: false,
      time_config: {
        type: 'percentage',
        value: 30,
        type_unit: '%',
        peak_hours: { start: '19:00', end: '23:00' }
      }
    });
  };

  const saveSettings = () => {
    console.log('Configurações salvas:', priceSettings);
    // Aqui você implementaria a lógica para salvar no backend
    alert('Configurações salvas com sucesso!');
  };

  const configSections = [
    {
      key: 'weather' as keyof PriceSettings,
      title: 'Configuração de Clima',
      description: 'Ajuste de preços baseado nas condições climáticas',
      icon: Cloud,
      color: 'from-blue-500 to-blue-600',
      enabled: true
    },
    {
      key: 'demand' as keyof PriceSettings,
      title: 'Configuração de Demanda',
      description: 'Ajuste de preços baseado na demanda do produto',
      icon: TrendingUp,
      color: 'from-green-500 to-green-600',
      enabled: true
    },
    {
      key: 'holidays' as keyof PriceSettings,
      title: 'Configuração de Feriados',
      description: 'Ajuste de preços em datas comemorativas',
      icon: Calendar,
      color: 'from-purple-500 to-purple-600',
      enabled: true
    },
    {
      key: 'gender' as keyof PriceSettings,
      title: 'Configuração de Gênero',
      description: 'Ajuste de preços baseado no perfil demográfico',
      icon: Users,
      color: 'from-pink-500 to-pink-600',
      enabled: true
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
              <Settings className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Configurações de Precificação
              </h1>
              <p className="text-gray-600">
                Configure os parâmetros de precificação dinâmica do sistema
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={resetToDefaults}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Restaurar Padrões
            </button>
            <button
              onClick={saveSettings}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all"
            >
              <Save className="w-4 h-4" />
              Salvar Configurações
            </button>
          </div>
        </div>
      </div>

      {/* Basic Price Settings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {configSections.map((section) => {
          const config = priceSettings[section.key] as ConfigItem;

          return (
            <div key={section.key} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className={`p-3 bg-gradient-to-r ${section.color} rounded-lg`}>
                  <section.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {section.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {section.description}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tipo de Ajuste
                    </label>
                    <select
                      value={config.type}
                      onChange={(e) => updateConfigItem(section.key, 'type', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="percentage">Porcentagem</option>
                      <option value="fixed">Valor Fixo</option>
                      <option value="multiplier">Multiplicador</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Valor
                    </label>
                    <div className="flex">
                      <input
                        type="number"
                        value={config.value}
                        onChange={(e) => updateConfigItem(section.key, 'value', Number(e.target.value))}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        min="0"
                        step="0.1"
                      />
                      <select
                        value={config.type_unit}
                        onChange={(e) => updateConfigItem(section.key, 'type_unit', e.target.value)}
                        className="px-3 py-2 border-l-0 border border-gray-300 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="%">%</option>
                        <option value="R$">R$</option>
                        <option value="x">x</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Peak Hours Configuration */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Configuração de Horário de Pico
              </h3>
              <p className="text-gray-600 text-sm">
                Ajuste de preços durante horários de maior demanda
              </p>
            </div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="sr-only peer"
              checked={priceSettings.is_peak_hours_enabled}
              onChange={(e) => updateConfigItem('is_peak_hours_enabled', '', e.target.checked)}
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            <span className="ml-3 text-sm font-medium text-gray-900">
              {priceSettings.is_peak_hours_enabled ? 'Ativado' : 'Desativado'}
            </span>
          </label>
        </div>

        {priceSettings.is_peak_hours_enabled && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tipo de Ajuste
              </label>
              <select
                value={priceSettings.peak_hours.type}
                onChange={(e) => updateConfigItem('peak_hours', 'type', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="percentage">Porcentagem</option>
                <option value="fixed">Valor Fixo</option>
                <option value="multiplier">Multiplicador</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Valor
              </label>
              <div className="flex">
                <input
                  type="number"
                  value={priceSettings.peak_hours.value}
                  onChange={(e) => updateConfigItem('peak_hours', 'value', Number(e.target.value))}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  min="0"
                  step="0.1"
                />
                <select
                  value={priceSettings.peak_hours.type_unit}
                  onChange={(e) => updateConfigItem('peak_hours', 'type_unit', e.target.value)}
                  className="px-3 py-2 border-l-0 border border-gray-300 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="%">%</option>
                  <option value="R$">R$</option>
                  <option value="x">x</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Horário de Início
              </label>
              <input
                type="time"
                value={priceSettings.peak_hours.peak_hours?.start || ''}
                onChange={(e) => updatePeakHours('peak_hours', 'start', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Horário de Fim
              </label>
              <input
                type="time"
                value={priceSettings.peak_hours.peak_hours?.end || ''}
                onChange={(e) => updatePeakHours('peak_hours', 'end', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        )}
      </div>

      {/* Time Configuration */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Configuração de Tempo
              </h3>
              <p className="text-gray-600 text-sm">
                Ajuste de preços baseado em configurações temporais específicas
              </p>
            </div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="sr-only peer"
              checked={priceSettings.is_time_enabled}
              onChange={(e) => updateConfigItem('is_time_enabled', '', e.target.checked)}
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            <span className="ml-3 text-sm font-medium text-gray-900">
              {priceSettings.is_time_enabled ? 'Ativado' : 'Desativado'}
            </span>
          </label>
        </div>

        {priceSettings.is_time_enabled && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tipo de Ajuste
              </label>
              <select
                value={priceSettings.time_config.type}
                onChange={(e) => updateConfigItem('time_config', 'type', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="percentage">Porcentagem</option>
                <option value="fixed">Valor Fixo</option>
                <option value="multiplier">Multiplicador</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Valor
              </label>
              <div className="flex">
                <input
                  type="number"
                  value={priceSettings.time_config.value}
                  onChange={(e) => updateConfigItem('time_config', 'value', Number(e.target.value))}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  min="0"
                  step="0.1"
                />
                <select
                  value={priceSettings.time_config.type_unit}
                  onChange={(e) => updateConfigItem('time_config', 'type_unit', e.target.value)}
                  className="px-3 py-2 border-l-0 border border-gray-300 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="%">%</option>
                  <option value="R$">R$</option>
                  <option value="x">x</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Horário de Início
              </label>
              <input
                type="time"
                value={priceSettings.time_config.peak_hours?.start || ''}
                onChange={(e) => updatePeakHours('time_config', 'start', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Horário de Fim
              </label>
              <input
                type="time"
                value={priceSettings.time_config.peak_hours?.end || ''}
                onChange={(e) => updatePeakHours('time_config', 'end', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        )}
      </div>

      {/* Preview/Summary */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Resumo das Configurações
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-700">
              <strong>Clima:</strong> {priceSettings.weather.type} {priceSettings.weather.value}{priceSettings.weather.type_unit}
            </p>
            <p className="text-gray-700">
              <strong>Demanda:</strong> {priceSettings.demand.type} {priceSettings.demand.value}{priceSettings.demand.type_unit}
            </p>
            <p className="text-gray-700">
              <strong>Feriados:</strong> {priceSettings.holidays.type} {priceSettings.holidays.value}{priceSettings.holidays.type_unit}
            </p>
            <p className="text-gray-700">
              <strong>Gênero:</strong> {priceSettings.gender.type} {priceSettings.gender.value}{priceSettings.gender.type_unit}
            </p>
          </div>
          <div>
            <p className="text-gray-700">
              <strong>Horário de Pico:</strong> {priceSettings.is_peak_hours_enabled ? 'Ativado' : 'Desativado'}
              {priceSettings.is_peak_hours_enabled && priceSettings.peak_hours.peak_hours && (
                <span className="ml-1">
                  ({priceSettings.peak_hours.peak_hours.start} - {priceSettings.peak_hours.peak_hours.end})
                </span>
              )}
            </p>
            <p className="text-gray-700">
              <strong>Configuração de Tempo:</strong> {priceSettings.is_time_enabled ? 'Ativado' : 'Desativado'}
              {priceSettings.is_time_enabled && priceSettings.time_config.peak_hours && (
                <span className="ml-1">
                  ({priceSettings.time_config.peak_hours.start} - {priceSettings.time_config.peak_hours.end})
                </span>
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
