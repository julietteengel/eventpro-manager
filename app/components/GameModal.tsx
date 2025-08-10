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
  title: 'Ticket Prices',
  icon: Zap,
  question: 'Set the minimum and maximum ticket price',
  description: 'These values will be used as limits for the event’s dynamic pricing.',
  motivational: 'Great! Now let’s detail the event location.',
  placeholder: ''
},
{
  id: 2,
  title: 'Event Location',
  icon: MapPin,
  question: 'Where will the event take place?',
  description: 'Describe the venue, type of environment, and characteristics that may influence demand. Consider factors such as capacity, accessibility, and location, as these can impact ticket prices.',
  motivational: 'Perfect! Let’s move on to peak hours! ⏰',
  placeholder: `Example: "Outdoor concert at Central Park, spacious area with capacity for 2,000 people, elevated stage, VIP area close to the stage, easy access by public transportation, parking available, special lighting, food trucks, and rest areas. The event will be held in an open area surrounded by trees, providing a unique nature experience. Enhanced security and portable restrooms distributed throughout the venue. Expected audience: young adults and adults, fans of pop and rock music."`
},
{
  id: 3,
  title: 'Schedule and Target Audience Information',
  icon: Clock,
  question: 'When do people usually buy tickets? And what is your audience profile?',
  description: 'Identify the days of the week and times with the highest ticket demand. Also, consider the profile of the audience attending the event (e.g., families, young people, professionals).',
  motivational: 'Excellent! Now let’s optimize your prices! 🎯',
  placeholder: `Example: "Most sales occur on Friday evenings and Saturdays during the day, especially between 6 PM and 10 PM. The main audience consists of young adults aged 18 to 35, groups of friends, and couples, many coming from neighborhoods near the park. There is also interest from families on Sunday afternoons. Special promotions for students increase demand on Wednesdays. The event attracts live music fans and people seeking cultural outdoor experiences."`
},
{
  id: 4,
  title: 'Pricing Configuration',
  icon: Zap,
  question: 'Set up the dynamic pricing factors',
  description: 'Our AI has analyzed your information and, based on your context, suggests using the parameters below for optimal product pricing.',
  motivational: 'Setup complete! Your prices will be optimized automatically! 🚀',
  placeholder: ''
},
{
  id: 5,
  title: 'Summary and Confirmation',
  icon: CheckCircle,
  question: 'Review the configuration summary before confirming',
  description: 'Check all the provided information and selected dynamic factors. Confirm to apply dynamic pricing to the event.',
  motivational: 'All set! Click to confirm and apply the configuration. ✅',
  placeholder: ''
}

];

// Fatores dinâmicos sugeridos pela "IA"
const generateDynamicFactors = (eventLocation: string, peakHours: string): DynamicFactor[] => {
  const factors: DynamicFactor[] = [
    {
  id: 'peak-hours',
  name: 'High Demand Hours',
  description: 'Increases prices during identified peak hours',
  value: '+20%',
  enabled: true,
  type: 'increase',
  technical_detail: "",
},
{
  id: 'weekend-boost',
  name: 'Weekend Premium',
  description: 'Higher prices on weekends due to increased demand',
  value: '+15%',
  enabled: true,
  type: 'increase',
  technical_detail: "",
},
{
  id: 'early-bird',
  name: 'Early Bird Discount',
  description: 'Reduced prices for sales made more than 30 days in advance',
  value: '-10%',
  enabled: true,
  type: 'decrease',
  technical_detail: "",
},
{
  id: 'last-minute',
  name: 'Last-Minute Urgency',
  description: 'Increases prices in the last 48 hours before the event',
  value: '+25%',
  enabled: true,
  type: 'increase',
  technical_detail: "",
},
{
  id: 'weather-outdoor',
  name: 'Weather Adjustment',
  description: eventLocation.toLowerCase().includes('ar livre') || eventLocation.toLowerCase().includes('outdoor') 
    ? 'Reduces prices when rain is forecast for outdoor events'
    : 'Adjusts prices based on weather conditions',
  value: eventLocation.toLowerCase().includes('ar livre') || eventLocation.toLowerCase().includes('outdoor') ? '-15%' : '-5%',
  enabled: eventLocation.toLowerCase().includes('ar livre') || eventLocation.toLowerCase().includes('outdoor'),
  type: 'decrease',
  technical_detail: "",
},
{
  id: 'high-demand',
  name: 'High Demand',
  description: 'Increases prices when more than 70% of tickets are sold',
  value: '+30%',
  enabled: true,
  type: 'increase',
  technical_detail: "",
},
{
  id: 'slow-sales',
  name: 'Low Demand Promotion',
  description: 'Reduces prices when sales are below expectations',
  value: '-20%',
  enabled: true,
  type: 'decrease',
  technical_detail: "",
},
{
  id: 'location-premium',
  name: 'Premium Location',
  description: eventLocation.toLowerCase().includes('centro') || eventLocation.toLowerCase().includes('nobre')
    ? 'Increases prices for central or upscale locations'
    : 'Adjustment based on the event location',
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
      name: 'Demand',
      description: 'When many people want to buy, the price may go up. If few people are buying, the price may go down to attract more customers.',
      technical_detail: 'This factor measures the number of interested customers in real time. The higher the demand compared to availability, the greater the tendency for prices to increase.'
    },
    gender: {
      name: 'Gender',
      description: 'Some promotions can be targeted to men or women, helping to balance the audience for the event.',
      technical_detail: 'The system checks the percentage of sales for each gender. If one group has lower attendance, the price can be reduced to encourage a more balanced audience.'
    },
    holidays: {
      name: 'Holidays',
      description: 'On holidays and special dates, more people tend to go out and attend events, so prices may change on those days.',
      technical_detail: 'The algorithm automatically identifies national and regional holidays and adjusts prices to take advantage of the natural increase in demand.'
    },
    weather: {
      name: 'Weather',
      description: 'If the weather is bad, like rain or cold, the price may be reduced to encourage people to attend the event.',
      technical_detail: 'Integrated with weather forecasts. If it detects rain, very cold weather, or unfavorable conditions, it applies discounts to reduce the impact on sales.'
    },
    peak_hours: {
      name: 'Peak Hours',
      description: 'During times when many people usually buy tickets, the price may go up. In quieter times, it can be cheaper.',
      technical_detail: 'Analyzes historical sales by the hour. If it detects above-average increases at a specific time, it adjusts prices to maximize revenue.'
    },
    time_config: {
      name: 'Time Configuration',
      description: 'Prices can vary depending on the day or time, helping to better distribute the audience and avoid crowding.',
      technical_detail: 'Allows manual configuration of fixed price adjustments for specific days and times, regardless of demand or other factors.'
    }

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
  const [isSubmitting2, setIsSubmitting2] = useState(false);

  // Função para resetar todo o estado do modal
  const handleCloseAndReset = () => {
    setCurrentStep(1);
    setFormData({ minPrice: '', maxPrice: '', eventLocation: '', peakHours: '' });
    setDynamicFactors([]);
    setDynamicPricingObj(null);
    setIsSubmitting(false);
    setIsSubmitting2(false);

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
    setIsSubmitting2(true);
    try {
      const graphqlQuery2 = {
        query: `
          mutation SetProductDynamicPricing($productId: String!, $aiPrompt: String!) {
            setProductDynamicPricing(productId: $productId, aiPrompt: $aiPrompt)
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
        body: JSON.stringify(graphqlQuery2),
      });


      const result = await response.json();
      const pricingObj = JSON.parse(result.data.setProductDynamicPricing);
      setDynamicPricingObj(pricingObj);

      // Avança para o passo 4 e exibe os fatores reais
      setDynamicFactors(parseDynamicPricingFactors(pricingObj));
      setIsSubmitting2(false);
      handleCloseAndReset();
    } catch (error) {
      console.error('Error submitting form:', error);
      setIsSubmitting2(false);
    }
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
              
              <h2 className="text-2xl font-bold mb-2">Dinamic Price Setup</h2>
              <p className="text-blue-100">para {eventName}</p>
              
              {/* Progress Bar */}
              <div className="mt-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span>Etapa {currentStep} de 5</span>
                  <span>{Math.round((currentStep / 5) * 100)}% Complete</span>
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
                        <label className="block text-sm font-semibold mb-1">Minimum ticket value</label>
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
                        <label className="block text-sm font-semibold mb-1">Max ticket value</label>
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
                          Minimum of 200 characters to proceed
                        </p>
                      )}
                      <button
                        type="button"
                        onClick={() => setCurrentStep(currentStep - 1)}
                        className="mt-4 px-4 py-2 rounded-lg bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 transition-all"
                      >
                        Go Back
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
                          Minimum of 200 characters to proceed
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
                        <h4 className="font-semibold text-blue-900 mb-2">📊 Configuration summary</h4>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-blue-700">Active Factores:</span>
                            <span className="font-semibold ml-2">{dynamicFactors.filter(f => f.enabled).length}</span>
                          </div>
                          <div>
                            <span className="text-blue-700">Inactive Factores:</span>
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
                        <strong>Event Location:</strong>
                        <div className="bg-gray-100 rounded p-2 mb-2">{formData.eventLocation}</div>
                        <strong>Audience and schedule:</strong>
                        <div className="bg-gray-100 rounded p-2 mb-2">{formData.peakHours}</div>
                        <strong>Dynamic Factories selecteds:</strong>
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
                        className={`w-full py-4 px-6 mb-6 z-99 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                          !isSubmitting2
                            ? 'bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white'
                            : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        {isSubmitting2 ? (
                          <>
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                              className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                            />
                            Configuring prices...
                          </>
                        ) : (
                          <>
                            <CheckCircle className="w-5 h-5" />
                            Confirm & Otimize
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
                      Next Step<ChevronRight className="w-5 h-5" />
                    </motion.button>
                  ) : currentStep === 5 ? (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleCloseAndReset}
                      className={`w-full py-4 px-6 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 bg-[#e4e5eb] text-[#9da1b0]`}
                    >
                      Cancel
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
                          Configuring parameters...
                        </>
                      ) : (
                        <>
                          <CheckCircle className="w-5 h-5" />
                          Proceed
                        </>
                      )}
                    </motion.button> : (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleSubmit2}
                      className={`w-full py-4 px-6 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                        !isSubmitting2
                          ? 'bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white'
                          : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      {isSubmitting2 ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                            className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                          />
                          Configuring prices...
                        </>
                      ) : (
                        <>
                          <CheckCircle className="w-5 h-5" />
                          Confirm & Otimize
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