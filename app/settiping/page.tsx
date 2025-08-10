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
}

interface PeakHoursConfig extends ConfigItem {
  peak_hours: PeakHours;
}

interface PriceSettings {
  weather: {
    enabled: boolean;
    config: ConfigItem;
  };
  demand: {
    enabled: boolean;
    config: ConfigItem;
  };
  holidays: {
    enabled: boolean;
    config: ConfigItem;
  };
  gender: {
    enabled: boolean;
    config: ConfigItem;
  };
  is_peak_hours_enabled: boolean;
  peak_hours: PeakHoursConfig;
}

export default function SettipingPage() {
  const [priceSettings, setPriceSettings] = useState<PriceSettings>({
    weather: {
      enabled: false,
      config: {
        type: 'percentage',
        value: 10,
        type_unit: '%'
      }
    },
    demand: {
      enabled: false,
      config: {
        type: 'percentage',
        value: 15,
        type_unit: '%'
      }
    },
    holidays: {
      enabled: false,
      config: {
        type: 'percentage',
        value: 25,
        type_unit: '%'
      }
    },
    gender: {
      enabled: false,
      config: {
        type: 'percentage',
        value: 5,
        type_unit: '%'
      }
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
    }
  });

  const toggleSection = (section: keyof Omit<PriceSettings, 'is_peak_hours_enabled' | 'peak_hours'>) => {
    setPriceSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        enabled: !prev[section].enabled
      }
    }));
  };

  const togglePeakHours = () => {
    setPriceSettings(prev => ({
      ...prev,
      is_peak_hours_enabled: !prev.is_peak_hours_enabled
    }));
  };

  const updateConfig = (section: keyof Omit<PriceSettings, 'is_peak_hours_enabled' | 'peak_hours'>, field: keyof ConfigItem, value: string | number) => {
    setPriceSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        config: {
          ...prev[section].config,
          [field]: value
        }
      }
    }));
  };

  const updatePeakHoursConfig = (field: keyof ConfigItem, value: string | number) => {
    setPriceSettings(prev => ({
      ...prev,
      peak_hours: {
        ...prev.peak_hours,
        [field]: value
      }
    }));
  };

  const updatePeakHoursTime = (timeField: keyof PeakHours, value: string) => {
    setPriceSettings(prev => ({
      ...prev,
      peak_hours: {
        ...prev.peak_hours,
        peak_hours: {
          ...prev.peak_hours.peak_hours,
          [timeField]: value
        }
      }
    }));
  };

  const resetForm = () => {
    setPriceSettings({
      weather: { enabled: false, config: { type: 'percentage', value: 10, type_unit: '%' } },
      demand: { enabled: false, config: { type: 'percentage', value: 15, type_unit: '%' } },
      holidays: { enabled: false, config: { type: 'percentage', value: 25, type_unit: '%' } },
      gender: { enabled: false, config: { type: 'percentage', value: 5, type_unit: '%' } },
      is_peak_hours_enabled: false,
      peak_hours: {
        type: 'percentage',
        value: 20,
        type_unit: '%',
        peak_hours: { start: '18:00', end: '22:00' }
      }
    });
  };

  const saveSettings = () => {
    // Transforma para o formato do payload original
    const payload = {
      price_setting: {
        weather: priceSettings.weather.enabled ? priceSettings.weather.config : null,
        demand: priceSettings.demand.enabled ? priceSettings.demand.config : null,
        holidays: priceSettings.holidays.enabled ? priceSettings.holidays.config : null,
        gender: priceSettings.gender.enabled ? priceSettings.gender.config : null,
        is_peak_hours_enabled: priceSettings.is_peak_hours_enabled,
        peak_hours: priceSettings.is_peak_hours_enabled ? priceSettings.peak_hours : null
      }
    };

    console.log('Payload final:', payload);
    alert('Configurações salvas com sucesso!');
  };

  const configSections = [
    {
      key: 'weather' as const,
      title: 'Configuração de Clima',
      description: 'Ajuste de preços baseado nas condições climáticas',
      icon: Cloud,
      color: 'from-blue-500 to-blue-600'
    },
    {
      key: 'demand' as const,
      title: 'Configuração de Demanda',
      description: 'Ajuste de preços baseado na demanda do produto',
      icon: TrendingUp,
      color: 'from-green-500 to-green-600'
    },
    {
      key: 'holidays' as const,
      title: 'Configuração de Feriados',
      description: 'Ajuste de preços em datas comemorativas',
      icon: Calendar,
      color: 'from-purple-500 to-purple-600'
    },
    {
      key: 'gender' as const,
      title: 'Configuração de Gênero',
      description: 'Ajuste de preços baseado no perfil demográfico',
      icon: Users,
      color: 'from-pink-500 to-pink-600'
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
                Configuração de Precificação
              </h1>
              <p className="text-gray-600">
                Configure os parâmetros de precificação dinâmica
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={resetForm}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Limpar Tudo
            </button>
            <button
              onClick={saveSettings}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all"
            >
              <Save className="w-4 h-4" />
              Salvar
            </button>
          </div>
        </div>
      </div>

      {/* Configuration Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {configSections.map((section) => {
          const sectionData = priceSettings[section.key];

          return (
            <div key={section.key} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              {/* Section Header with Toggle */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className={`p-3 bg-gradient-to-r ${section.color} rounded-lg`}>
                    <section.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {section.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {section.description}
                    </p>
                  </div>
                </div>

                {/* Toggle Switch */}
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={sectionData.enabled}
                    onChange={() => toggleSection(section.key)}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  <span className="ml-3 text-sm font-medium text-gray-900">
                    {sectionData.enabled ? 'Ativado' : 'Desativado'}
                  </span>
                </label>
              </div>

              {/* Configuration Fields (only shown when enabled) */}
              {sectionData.enabled && (
                <div className="space-y-4 pt-4 border-t border-gray-100">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Tipo de Ajuste
                      </label>
                      <select
                        value={sectionData.config.type}
                        onChange={(e) => updateConfig(section.key, 'type', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="percentage">Porcentagem</option>
                        <option value="fixed">Valor Fixo</option>
                        <option value="multiplier">Multiplicador</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Valor e Unidade
                      </label>
                      <div className="flex">
                        <input
                          type="number"
                          value={sectionData.config.value}
                          onChange={(e) => updateConfig(section.key, 'value', Number(e.target.value))}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          min="0"
                          step="0.1"
                        />
                        <select
                          value={sectionData.config.type_unit}
                          onChange={(e) => updateConfig(section.key, 'type_unit', e.target.value)}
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
              )}
            </div>
          );
        })}
      </div>

      {/* Peak Hours Configuration */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        {/* Peak Hours Header with Toggle */}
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

          {/* Toggle Switch */}
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="sr-only peer"
              checked={priceSettings.is_peak_hours_enabled}
              onChange={togglePeakHours}
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            <span className="ml-3 text-sm font-medium text-gray-900">
              {priceSettings.is_peak_hours_enabled ? 'Ativado' : 'Desativado'}
            </span>
          </label>
        </div>

        {/* Peak Hours Configuration Fields (only shown when enabled) */}
        {priceSettings.is_peak_hours_enabled && (
          <div className="space-y-4 pt-4 border-t border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tipo de Ajuste
                </label>
                <select
                  value={priceSettings.peak_hours.type}
                  onChange={(e) => updatePeakHoursConfig('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="percentage">Porcentagem</option>
                  <option value="fixed">Valor Fixo</option>
                  <option value="multiplier">Multiplicador</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Valor e Unidade
                </label>
                <div className="flex">
                  <input
                    type="number"
                    value={priceSettings.peak_hours.value}
                    onChange={(e) => updatePeakHoursConfig('value', Number(e.target.value))}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    min="0"
                    step="0.1"
                  />
                  <select
                    value={priceSettings.peak_hours.type_unit}
                    onChange={(e) => updatePeakHoursConfig('type_unit', e.target.value)}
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
                  value={priceSettings.peak_hours.peak_hours.start}
                  onChange={(e) => updatePeakHoursTime('start', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Horário de Fim
                </label>
                <input
                  type="time"
                  value={priceSettings.peak_hours.peak_hours.end}
                  onChange={(e) => updatePeakHoursTime('end', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Preview/Summary */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Resumo das Configurações Ativas
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="space-y-2">
            {configSections.map((section) => {
              const sectionData = priceSettings[section.key];
              return (
                <p key={section.key} className="text-gray-700">
                  <strong>{section.title.split(' ')[2]}:</strong>
                  {sectionData.enabled
                    ? ` ${sectionData.config.type} ${sectionData.config.value}${sectionData.config.type_unit}`
                    : ' Desativado'
                  }
                </p>
              );
            })}
          </div>
          <div className="space-y-2">
            <p className="text-gray-700">
              <strong>Horário de Pico:</strong> {priceSettings.is_peak_hours_enabled ? 'Ativado' : 'Desativado'}
              {priceSettings.is_peak_hours_enabled && (
                <span className="ml-1">
                  ({priceSettings.peak_hours.peak_hours.start} - {priceSettings.peak_hours.peak_hours.end})
                  <br />
                  <span className="ml-16">
                    {priceSettings.peak_hours.type} {priceSettings.peak_hours.value}{priceSettings.peak_hours.type_unit}
                  </span>
                </span>
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
