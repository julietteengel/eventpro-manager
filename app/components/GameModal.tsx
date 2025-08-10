'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, CheckCircle, MapPin, Clock, Zap } from 'lucide-react';


interface GameModalProps {
  isOpen: boolean;
  onClose: () => void;
  eventName: string;
  productId: string;
}

interface FormData {
  eventLocation: string;
  peakHours: string;
  minPrice: string;
  maxPrice: string;
}

interface DynamicFactor {
  id: string;
  name: string;
  description: string;
  value: string;
  enabled: boolean;
  type: 'increase' | 'decrease';
  technical_detail: string;
}

const steps = [
  {
    id: 1,
    title: 'Valores do Ticket',
    icon: Zap,
    question: 'Defina o valor mínimo e máximo do ticket',
    description: 'Esses valores serão usados como limites para a precificação dinâmica do evento.',
    motivational: 'Ótimo! Agora vamos detalhar o local do evento.',
    placeholder: ''
  },
  {
    id: 2,
    title: 'Local do Evento',
    icon: MapPin,
    question: 'Onde será realizado o evento?',
    description: 'Descreva o local, tipo de ambiente e características que podem influenciar a demanda. Considere fatores como capacidade, acessibilidade e localização, informações que podem impactar o preço dos ingressos.',
    motivational: 'Perfeito! Vamos para os horários de pico! ⏰',
    placeholder: `Exemplo: "Show ao ar livre no Parque Central, espaço amplo com capacidade para 2000 pessoas, palco elevado, área VIP próxima ao palco, fácil acesso por transporte público, estacionamento disponível, iluminação especial, food trucks e áreas de descanso. O evento será realizado em uma área aberta cercada por árvores, proporcionando uma experiência única em contato com a natureza. Segurança reforçada e banheiros químicos distribuídos pelo local. Público esperado: jovens e adultos, fãs de música pop e rock."`
  },
  {
    id: 3,
    title: 'Informações de Horários e público alvo',
    icon: Clock,
    question: 'Quando as pessoas mais compram ingressos? E, qual é o perfil do seu público?',
    description: 'Identifique os dias da semana e horários com maior procura por ingressos. Considere também o perfil do público que frequenta o evento (ex: famílias, jovens, profissionais)',
    motivational: 'Excelente! Agora vamos otimizar seus preços! 🎯',
    placeholder: `Exemplo: "A maioria das vendas ocorre nas sextas-feiras à noite e aos sábados durante o dia, especialmente entre 18h e 22h. O público predominante são jovens adultos entre 18 e 35 anos, grupos de amigos e casais, muitos vindos de bairros próximos ao parque. Há também interesse de famílias durante o domingo à tarde. Promoções especiais para estudantes aumentam a procura nas quartas-feiras. O evento atrai fãs de música ao vivo e pessoas que buscam experiências culturais ao ar livre."`
  },
  {
    id: 4,
    title: 'Configuração de Preços',
    icon: Zap,
    question: 'Configure os fatores de preço dinâmico',
    description: 'Nossa IA analisou suas informações e com base em todo o seu contexto sujere que você use os parâmetros abaixo para melhor precificação do seu produto.',
    motivational: 'Configuração finalizada! Seus preços serão otimizados automaticamente! 🚀',
    placeholder: ''
  },
  {
    id: 5,
    title: 'Resumo e Confirmação',
    icon: CheckCircle,
    question: 'Confira o resumo da configuração antes de confirmar',
    description: 'Revise todas as informações fornecidas e os fatores dinâmicos selecionados. Confirme para aplicar a precificação dinâmica ao evento.',
    motivational: 'Tudo pronto! Clique para confirmar e aplicar a configuração. ✅',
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
      type: 'increase',
      technical_detail: "",
    },
    {
      id: 'weekend-boost',
      name: 'Fim de Semana Premium',
      description: 'Preços mais altos nos fins de semana devido à maior procura',
      value: '+15%',
      enabled: true,
      type: 'increase',
      technical_detail: "",
    },
    {
      id: 'early-bird',
      name: 'Desconto Antecipado',
      description: 'Preços reduzidos para vendas com mais de 30 dias de antecedência',
      value: '-10%',
      enabled: true,
      type: 'decrease',
      technical_detail: "",
    },
    {
      id: 'last-minute',
      name: 'Urgência de Última Hora',
      description: 'Aumenta preços nas últimas 48 horas antes do evento',
      value: '+25%',
      enabled: true,
      type: 'increase',
      technical_detail: "",
    },
    {
      id: 'weather-outdoor',
      name: 'Ajuste Climático',
      description: eventLocation.toLowerCase().includes('ar livre') || eventLocation.toLowerCase().includes('outdoor') 
        ? 'Reduz preços quando há previsão de chuva para eventos ao ar livre'
        : 'Ajusta preços baseado nas condições climáticas',
      value: eventLocation.toLowerCase().includes('ar livre') || eventLocation.toLowerCase().includes('outdoor') ? '-15%' : '-5%',
      enabled: eventLocation.toLowerCase().includes('ar livre') || eventLocation.toLowerCase().includes('outdoor'),
      type: 'decrease',
      technical_detail: "",
    },
    {
      id: 'high-demand',
      name: 'Demanda Elevada',
      description: 'Aumenta preços quando mais de 70% dos ingressos são vendidos',
      value: '+30%',
      enabled: true,
      type: 'increase',
      technical_detail: "",
    },
    {
      id: 'slow-sales',
      name: 'Promoção por Baixa Procura',
      description: 'Reduz preços quando as vendas estão abaixo do esperado',
      value: '-20%',
      enabled: true,
      type: 'decrease',
      technical_detail: "",
    },
    {
      id: 'location-premium',
      name: 'Local Premium',
      description: eventLocation.toLowerCase().includes('centro') || eventLocation.toLowerCase().includes('nobre')
        ? 'Aumenta preços para locais centrais ou nobres'
        : 'Ajuste baseado na localização do evento',
      value: eventLocation.toLowerCase().includes('centro') || eventLocation.toLowerCase().includes('nobre') ? '+10%' : '+5%',
      enabled: eventLocation.toLowerCase().includes('centro') || eventLocation.toLowerCase().includes('nobre'),
      type: 'increase',
      technical_detail: "",
    }
  ];

  return factors;
};

// Função para transformar o objeto recebido em DynamicFactor[]
function parseDynamicPricingFactors(dynamicPricingObj: any): DynamicFactor[] {
  const mapping: Record<string, { name: string; description: string; technical_detail: string }> = {
    demand: {
      name: 'Demanda',
      description: 'Quando muita gente quer comprar, o preço pode subir. Se pouca gente compra, o preço pode baixar para atrair mais pessoas.',
      technical_detail: 'Este fator mede a quantidade de pessoas interessadas em tempo real. Quanto maior a procura em relação à disponibilidade, maior a tendência de aumento no preço.'
    },
    gender: {
      name: 'Gênero',
      description: 'Algumas promoções podem ser feitas para homens ou mulheres, ajudando a equilibrar o público do evento.',
      technical_detail: 'O sistema verifica o percentual de vendas para cada gênero. Se um grupo estiver com menos presença, o preço pode reduzir para atrair mais equilíbrio no público.'
    },
    holidays: {
      name: 'Feriados',
      description: 'Em feriados e datas especiais, mais pessoas costumam sair e participar de eventos, então o preço pode mudar nesses dias.',
      technical_detail: 'O algoritmo identifica automaticamente feriados nacionais e regionais e ajusta os preços para aproveitar o aumento natural da procura.'
    },
    weather: {
      name: 'Clima',
      description: 'Se o tempo estiver ruim, como chuva ou frio, o preço pode baixar para incentivar as pessoas a irem ao evento.',
      technical_detail: 'Integração com previsão do tempo. Se detecta chuva, frio intenso ou condições desfavoráveis, aplica desconto para reduzir impacto nas vendas.'
    },
    peak_hours: {
      name: 'Horário de Pico',
      description: 'Em horários em que muita gente costuma comprar ingressos, o preço pode aumentar. Em horários mais tranquilos, pode ficar mais barato.',
      technical_detail: 'Analisa o histórico de vendas por hora. Se detectar aumento acima da média em um horário específico, ajusta preços para maximizar receita.'
    },
    time_config: {
      name: 'Configuração Temporal',
      description: 'O preço pode variar conforme o dia ou horário, ajudando a distribuir melhor o público e evitar aglomerações.',
      technical_detail: 'Permite configurar manualmente faixas de dias e horários com ajustes de preço fixos, independente da demanda ou outros fatores.'
    },
  };

  return Object.entries(dynamicPricingObj)
    .filter(([key, value]) => mapping[key] && value && typeof value === 'object' && value.value !== undefined)
    .map(([key, value]: [string, any]) => ({
      id: key,
      name: mapping[key].name,
      description: mapping[key].description,
      technical_detail: mapping[key].technical_detail,
      value: `${value.type === 'increase' ? '+' : '-'}${value.value}${value.type_unit}`,
      enabled: value.value > 0,
      type: value.type,
    }));
}


export default function GameModal({ isOpen, onClose, eventName, productId }: GameModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    minPrice: '',
    maxPrice: '',
    eventLocation: '',
    peakHours: ''
  });
  const [dynamicFactors, setDynamicFactors] = useState<DynamicFactor[]>([]);
  const [dynamicPricingObj, setDynamicPricingObj] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Função para resetar todo o estado do modal
  const handleCloseAndReset = () => {
    setCurrentStep(1);
    setFormData({ minPrice: '', maxPrice: '', eventLocation: '', peakHours: '' });
    setDynamicFactors([]);
    setDynamicPricingObj(null);
    setIsSubmitting(false);
    onClose();
  };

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
    
    if (currentStep < 5) {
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
      const graphqlQuery = {
        query: `
          query GetProductDynamicPricing($productId: String!, $aiPrompt: String!) {
            getProductDynamicPricing(productId: $productId, aiPrompt: $aiPrompt)
          }
        `,
        variables: {
          productId: productId, 
          aiPrompt: `
            Abaixo estão alguma informações sobre o evento que devem ser consideradas para a configuração de preços dinâmicos:
            Local do evento: ${formData.eventLocation}
            Horários de pico e publico alvo: ${formData.peakHours}
            `
        }
      };

      const response = await fetch('http://localhost:4000/graphql', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(graphqlQuery),
      });


      const result = await response.json();
      const pricingObj = JSON.parse(result.data.getProductDynamicPricing);
      setDynamicPricingObj(pricingObj);

      // Avança para o passo 4 e exibe os fatores reais
      setDynamicFactors(parseDynamicPricingFactors(pricingObj));
      setCurrentStep(4);
      setIsSubmitting(false);
    } catch (error) {
      console.error('Error submitting form:', error);
      setIsSubmitting(false);
    }
  };

  // Novo submit do último passo
  const handleSubmit2 = async () => {
    // TODO: implementar ação final de confirmação
  };

  const getCurrentStepData = () => steps.find(step => step.id === currentStep);
  const currentStepData = getCurrentStepData();

  const getFieldValue = () => {
    switch (currentStep) {
      case 1: return formData.minPrice && formData.maxPrice ? 'ok' : '';
      case 2: return formData.eventLocation;
      case 3: return formData.peakHours;
      default: return '';
    }
  };

  const setFieldValue = (value: string, field?: string) => {
    switch (currentStep) {
      case 1:
        if (field === 'minPrice') handleInputChange('minPrice', value);
        if (field === 'maxPrice') handleInputChange('maxPrice', value);
        break;
      case 2: handleInputChange('eventLocation', value); break;
      case 3: handleInputChange('peakHours', value); break;
    }
  };

  const isStepComplete =
    (currentStep === 1 && formData.minPrice && formData.maxPrice) ||
    (currentStep === 2 && formData.eventLocation.trim().length >= 200) ||
    (currentStep === 3 && formData.peakHours.trim().length >= 200) ||
    currentStep > 3;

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
                  <span>Etapa {currentStep} de 5</span>
                  <span>{Math.round((currentStep / 5) * 100)}% Completo</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(currentStep / 5) * 100}%` }}
                    transition={{ duration: 0.3 }}
                    className="bg-white rounded-full h-2"
                  />
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              {currentStep <= steps.length && currentStepData && (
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

                  {/* Step 1: min/max price */}
                  {currentStep === 1 && (
                    <div className="mb-6 flex gap-4">
                      <div className="flex-1">
                        <label className="block text-sm font-semibold mb-1">Valor mínimo do ticket</label>
                        <input
                          type="number"
                          min={0}
                          value={formData.minPrice}
                          onChange={e => setFieldValue(e.target.value, 'minPrice')}
                          className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none"
                          placeholder="Ex: 30"
                        />
                      </div>
                      <div className="flex-1">
                        <label className="block text-sm font-semibold mb-1">Valor máximo do ticket</label>
                        <input
                          type="number"
                          min={0}
                          value={formData.maxPrice}
                          onChange={e => setFieldValue(e.target.value, 'maxPrice')}
                          className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none"
                          placeholder="Ex: 200"
                        />
                      </div>
                    </div>
                  )}

                  {/* Step 2: event location */}
                  {currentStep === 2 && (
                    <div className="mb-6">
                      <textarea
                        value={formData.eventLocation}
                        onChange={e => setFieldValue(e.target.value)}
                        placeholder={currentStepData.placeholder}
                        className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none resize-none h-24 transition-colors"
                      />
                      {formData.eventLocation.trim().length < 200 && (
                        <p className="text-red-500 text-xs mt-2">
                          Mínimo de 200 caracteres para avançar.
                        </p>
                      )}
                      <button
                        type="button"
                        onClick={() => setCurrentStep(currentStep - 1)}
                        className="mt-4 px-4 py-2 rounded-lg bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 transition-all"
                      >
                        Voltar
                      </button>
                    </div>
                  )}

                  {/* Step 3: peak hours and audience */}
                  {currentStep === 3 && (
                    <div className="mb-6">
                      <textarea
                        value={formData.peakHours}
                        onChange={e => setFieldValue(e.target.value)}
                        placeholder={currentStepData.placeholder}
                        className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none resize-none h-24 transition-colors"
                      />
                      {formData.peakHours.trim().length < 200 && (
                        <p className="text-red-500 text-xs mt-2">
                          Mínimo de 200 caracteres para avançar.
                        </p>
                      )}
                      <button
                        type="button"
                        onClick={() => setCurrentStep(currentStep - 1)}
                        className="mt-4 px-4 py-2 rounded-lg bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 transition-all"
                      >
                        Voltar
                      </button>
                    </div>
                  )}

                  {/* Dynamic Factors Configuration for step 4 */}
                  {currentStep === 4 && (
                    <div className="mb-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
                        {dynamicFactors.filter(f => f.enabled).map((factor) => (
                          <motion.div
                            key={factor.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                              factor.type === 'increase' 
                                ? 'border-red-200 bg-red-50' 
                                : 'border-green-200 bg-green-50'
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

                  {/* Resumo e Confirmação */}
                  {currentStep === 5 && (
                    <div className="text-left">
                      <div className="mb-4">
                        <strong>Local do Evento:</strong>
                        <div className="bg-gray-100 rounded p-2 mb-2">{formData.eventLocation}</div>
                        <strong>Horários e Público:</strong>
                        <div className="bg-gray-100 rounded p-2 mb-2">{formData.peakHours}</div>
                        <strong>Fatores Dinâmicos Selecionados:</strong>
                        <ul className="list-disc ml-6">
                          {dynamicFactors.filter(f => f.enabled).map(factor => (
                            <li key={factor.id}>
                              <span className="font-semibold">{factor.name}</span>: {factor.description} <span className="text-blue-600">{factor.value}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <p className="text-blue-600 font-semibold mb-6">{steps[4].motivational}</p>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleSubmit2}
                        disabled={isSubmitting}
                        className={`w-full py-4 px-6 mb-6 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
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
                    </div>
                  )}

                  {/* Motivational Text */}
                  {currentStep < steps.length && (
                    <p className="text-blue-600 font-semibold mb-6">
                      {currentStepData.motivational}
                    </p>
                  )}

                  {/* Action Button */}
                  {currentStep < steps.length  && currentStep !== 3 ? (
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
                  ) : currentStep === 5 ? (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleCloseAndReset}
                      className={`w-full py-4 px-6 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 bg-[#e4e5eb] text-[#9da1b0]`}
                    >
                      Cancelar
                    </motion.button>
                  ) : currentStep === 3 ? <motion.button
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
                          Configurando Parâmetros...
                        </>
                      ) : (
                        <>
                          <CheckCircle className="w-5 h-5" />
                          Prosseguir
                        </>
                      )}
                    </motion.button> : (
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