'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, CheckCircle, MapPin, Clock, Zap } from 'lucide-react';
import { Switch } from '@/components/ui/switch';

interface GameModalProps {
  isOpen: boolean;
  onClose: () => void;
  eventName: string;
}

interface FormData {
  eventLocation: string;
  peakHours: string;
}

interface DynamicFactor {
  id: string;
  name: string;
  description: string;
  value: string;
  enabled: boolean;
  type: 'increase' | 'decrease';
}

const steps = [
  {
    id: 1,
    title: 'Local do Evento',
    icon: MapPin,
    question: 'Onde será realizado o evento?',
    description: 'Descreva o local, tipo de ambiente e características que podem influenciar a demanda 📍',
    motivational: 'Perfeito! Vamos para os horários de pico! ⏰',
    placeholder: 'ex: Teatro ao ar livre no centro da cidade, 500 lugares, fácil acesso de transporte público'
  },
  {
    id: 2,
    title: 'Horários de Pico',
    icon: Clock,
    question: 'Quando as pessoas mais compram ingressos?',
    description: 'Identifique os dias da semana e horários com maior procura por ingressos ⏰',
    motivational: 'Excelente! Agora vamos otimizar seus preços! 🎯',
    placeholder: 'ex: Sextas-feiras das 18h às 21h, fins de semana durante o dia'
  },
  {
    id: 3,
    title: 'Configuração de Preços',
    icon: Zap,
    question: 'Configure os fatores de preço dinâmico',
    description: 'Nossa IA analisou suas informações e sugere estes ajustes de preço. Ative ou desative conforme necessário 🤖',
    motivational: 'Configuração finalizada! Seus preços serão otimizados automaticamente! 🚀',
    placeholder: ''
  }
];

// Fatores dinâmicos sugeridos pela "IA"
const generateDynamicFactors = (eventLocation: string, peakHours: string): DynamicFactor[] => {
  const factors: DynamicFactor[] = [
    {
      id: 'peak-hours',
      name: 'Horários de Alta Demanda',
      description: 'Aumenta preços durante os horários de pico identificados',
      value: '+20%',
      enabled: true,
      type: 'increase'
    },
    {
      id: 'weekend-boost',
      name: 'Fim de Semana Premium',
      description: 'Preços mais altos nos fins de semana devido à maior procura',
      value: '+15%',
      enabled: true,
      type: 'increase'
    },
    {
      id: 'early-bird',
      name: 'Desconto Antecipado',
      description: 'Preços reduzidos para vendas com mais de 30 dias de antecedência',
      value: '-10%',
      enabled: true,
      type: 'decrease'
    },
    {
      id: 'last-minute',
      name: 'Urgência de Última Hora',
      description: 'Aumenta preços nas últimas 48 horas antes do evento',
      value: '+25%',
      enabled: true,
      type: 'increase'
    },
    {
      id: 'weather-outdoor',
      name: 'Ajuste Climático',
      description: eventLocation.toLowerCase().includes('ar livre') || eventLocation.toLowerCase().includes('outdoor') 
        ? 'Reduz preços quando há previsão de chuva para eventos ao ar livre'
        : 'Ajusta preços baseado nas condições climáticas',
      value: eventLocation.toLowerCase().includes('ar livre') || eventLocation.toLowerCase().includes('outdoor') ? '-15%' : '-5%',
      enabled: eventLocation.toLowerCase().includes('ar livre') || eventLocation.toLowerCase().includes('outdoor'),
      type: 'decrease'
    },
    {
      id: 'high-demand',
      name: 'Demanda Elevada',
      description: 'Aumenta preços quando mais de 70% dos ingressos são vendidos',
      value: '+30%',
      enabled: true,
      type: 'increase'
    },
    {
      id: 'slow-sales',
      name: 'Promoção por Baixa Procura',
      description: 'Reduz preços quando as vendas estão abaixo do esperado',
      value: '-20%',
      enabled: true,
      type: 'decrease'
    },
    {
      id: 'location-premium',
      name: 'Local Premium',
      description: eventLocation.toLowerCase().includes('centro') || eventLocation.toLowerCase().includes('nobre')
        ? 'Aumenta preços para locais centrais ou nobres'
        : 'Ajuste baseado na localização do evento',
      value: eventLocation.toLowerCase().includes('centro') || eventLocation.toLowerCase().includes('nobre') ? '+10%' : '+5%',
      enabled: eventLocation.toLowerCase().includes('centro') || eventLocation.toLowerCase().includes('nobre'),
      type: 'increase'
    }
  ];

  return factors;
};

export default function GameModal({ isOpen, onClose, eventName }: GameModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    eventLocation: '',
    peakHours: ''
  });
  const [dynamicFactors, setDynamicFactors] = useState<DynamicFactor[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNext = () => {
    if (currentStep === 2) {
      // Gerar fatores dinâmicos baseados nas informações fornecidas
      const factors = generateDynamicFactors(formData.eventLocation, formData.peakHours);
      setDynamicFactors(factors);
    }
    
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleFactorToggle = (factorId: string) => {
    setDynamicFactors(prev => 
      prev.map(factor => 
        factor.id === factorId 
          ? { ...factor, enabled: !factor.enabled }
          : factor
      )
    );
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/dynamic-pricing', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          eventName,
          eventLocation: formData.eventLocation,
          peakHours: formData.peakHours,
          dynamicFactors: dynamicFactors,
          timestamp: new Date().toISOString()
        }),
      });
      
      if (response.ok) {
        // Success animation and close
        setTimeout(() => {
          onClose();
          setCurrentStep(1);
          setFormData({
            eventLocation: '',
            peakHours: ''
          });
          setDynamicFactors([]);
          setIsSubmitting(false);
        }, 2000);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setIsSubmitting(false);
    }
  };

  const getCurrentStepData = () => steps.find(step => step.id === currentStep);
  const currentStepData = getCurrentStepData();

  const getFieldValue = () => {
    switch (currentStep) {
      case 1: return formData.eventLocation;
      case 2: return formData.peakHours;
      default: return '';
    }
  };

  const setFieldValue = (value: string) => {
    switch (currentStep) {
      case 1: handleInputChange('eventLocation', value); break;
      case 2: handleInputChange('peakHours', value); break;
    }
  };

  const isStepComplete = currentStep === 3 || getFieldValue().trim() !== '';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 20, stiffness: 300 }}
            className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl shadow-2xl overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6 text-white">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-white hover:text-gray-200 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              
              <h2 className="text-2xl font-bold mb-2">Configuração de Preço Dinâmico</h2>
              <p className="text-blue-100">para {eventName}</p>
              
              {/* Progress Bar */}
              <div className="mt-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span>Etapa {currentStep} de 3</span>
                  <span>{Math.round((currentStep / 3) * 100)}% Completo</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(currentStep / 3) * 100}%` }}
                    transition={{ duration: 0.3 }}
                    className="bg-white rounded-full h-2"
                  />
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              {currentStep <= 3 && currentStepData && (
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-center"
                >
                  {/* Icon */}
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full flex items-center justify-center">
                    <currentStepData.icon className="w-8 h-8 text-blue-600" />
                  </div>

                  {/* Question */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {currentStepData.question}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-gray-600 mb-6">
                    {currentStepData.description}
                  </p>

                  {/* Input for steps 1 and 2 */}
                  {currentStep <= 2 && (
                    <div className="mb-6">
                      <textarea
                        value={getFieldValue()}
                        onChange={(e) => setFieldValue(e.target.value)}
                        placeholder={currentStepData.placeholder}
                        className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none resize-none h-24 transition-colors"
                      />
                    </div>
                  )}

                  {/* Dynamic Factors Configuration for step 3 */}
                  {currentStep === 3 && (
                    <div className="mb-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
                        {dynamicFactors.map((factor) => (
                          <motion.div
                            key={factor.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                              factor.enabled 
                                ? factor.type === 'increase' 
                                  ? 'border-red-200 bg-red-50' 
                                  : 'border-green-200 bg-green-50'
                                : 'border-gray-200 bg-gray-50'
                            }`}
                          >
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <h4 className="font-semibold text-gray-900 text-sm">
                                    {factor.name}
                                  </h4>
                                  <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                                    factor.type === 'increase' 
                                      ? 'bg-red-100 text-red-700' 
                                      : 'bg-green-100 text-green-700'
                                  }`}>
                                    {factor.value}
                                  </span>
                                </div>
                                <p className="text-gray-600 text-xs leading-relaxed">
                                  {factor.description}
                                </p>
                              </div>
                              <Switch
                                checked={factor.enabled}
                                onCheckedChange={() => handleFactorToggle(factor.id)}
                                className="ml-3"
                              />
                            </div>
                          </motion.div>
                        ))}
                      </div>
                      
                      {/* Summary */}
                      <div className="mt-6 p-4 bg-blue-50 rounded-xl">
                        <h4 className="font-semibold text-blue-900 mb-2">📊 Resumo da Configuração</h4>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-blue-700">Fatores Ativos:</span>
                            <span className="font-semibold ml-2">{dynamicFactors.filter(f => f.enabled).length}</span>
                          </div>
                          <div>
                            <span className="text-blue-700">Fatores Inativos:</span>
                            <span className="font-semibold ml-2">{dynamicFactors.filter(f => !f.enabled).length}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Motivational Text */}
                  <p className="text-blue-600 font-semibold mb-6">
                    {currentStepData.motivational}
                  </p>

                  {/* Action Button */}
                  {currentStep < 3 ? (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleNext}
                      disabled={!isStepComplete}
                      className={`w-full py-4 px-6 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                        isStepComplete
                          ? 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white'
                          : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      Próxima Etapa <ChevronRight className="w-5 h-5" />
                    </motion.button>
                  ) : (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      className={`w-full py-4 px-6 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                        !isSubmitting
                          ? 'bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white'
                          : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      {isSubmitting ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                            className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                          />
                          Configurando preços...
                        </>
                      ) : (
                        <>
                          <CheckCircle className="w-5 h-5" />
                          Confirmar & Otimizar
                        </>
                      )}
                    </motion.button>
                  )}
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}