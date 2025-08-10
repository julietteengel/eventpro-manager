'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, DollarSign, MapPin, Users, Zap, TrendingUp, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { mockEvents, Event } from '@/lib/mockData';

interface CustomerViewPageProps {
  params: {
    id: string;
  };
}

interface DynamicPricingData {
  eventId: string;
  basePrice: number;
  currentDynamicPrice: number;
  hasDynamicPricing: boolean;
  factors?: {
    salesPace: string;
    demand: string;
    peakHour: string;
    weekendHoliday: string;
    weather: string;
  };
}

export default function CustomerViewPage({ params }: CustomerViewPageProps) {
  const [dynamicPricing, setDynamicPricing] = useState<DynamicPricingData | null>(null);
  const [loading, setLoading] = useState(true);

  // Debug logs para diagnosticar o problema
  console.log('ID do evento na URL:', params.id);
  console.log('Todos os eventos disponíveis:', mockEvents.map(e => ({ id: e.id, name: e.name })));
  
  const event = mockEvents.find(e => e.id === params.id);
  console.log('Evento encontrado:', event);

  if (!event) {
    console.log('Evento não encontrado para o ID:', params.id);
    notFound();
  }

  useEffect(() => {
    const fetchDynamicPricing = async () => {
      try {
        const response = await fetch(`/api/dynamic-pricing?eventId=${params.id}`);
        const result = await response.json();
        
        if (result.success) {
          setDynamicPricing(result.data);
        }
      } catch (error) {
        console.error('Error fetching dynamic pricing:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDynamicPricing();
  }, [params.id]);

  const currentPrice = dynamicPricing?.currentDynamicPrice || event.price;
  const basePrice = dynamicPricing?.basePrice || event.price;
  const priceChange = currentPrice - basePrice;
  const priceChangePercent = basePrice > 0 ? ((priceChange / basePrice) * 100) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        className="container mx-auto px-4 pt-8 pb-6"
      >
        <Link href="/customer-view" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold">
          <ArrowLeft className="w-5 h-5" />
          Voltar aos Eventos
        </Link>
      </motion.header>

      {/* Event Details */}
      <main className="container mx-auto px-4 pb-12">
        <div className="max-w-4xl mx-auto">
          {/* Event Hero */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8"
          >
            {/* Image */}
            <div className="relative h-64 md:h-80">
              <img
                src={event.image}
                alt={event.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              {/* Category Badge */}
              <div className="absolute top-6 left-6">
                <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold bg-white/90 text-gray-900">
                  {event.category}
                </span>
              </div>
              
              {/* Dynamic Price Badge */}
              <div className="absolute bottom-6 right-6">
                <div className="bg-white/95 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-lg">
                  {loading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                      <span className="text-gray-600">Carregando preço...</span>
                    </div>
                  ) : (
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-2 mb-1">
                        <span className="text-3xl font-bold text-gray-900">${currentPrice}</span>
                        {dynamicPricing?.hasDynamicPricing && (
                          <Zap className="w-5 h-5 text-yellow-500" />
                        )}
                      </div>
                      
                      {dynamicPricing?.hasDynamicPricing && Math.abs(priceChange) > 0.01 && (
                        <div className={`flex items-center justify-center gap-1 text-sm ${
                          priceChange > 0 ? 'text-red-600' : 'text-green-600'
                        }`}>
                          <TrendingUp className={`w-3 h-3 ${priceChange < 0 ? 'rotate-180' : ''}`} />
                          <span>
                            {priceChange > 0 ? '+' : ''}${priceChange.toFixed(2)} 
                            ({priceChangePercent > 0 ? '+' : ''}{priceChangePercent.toFixed(1)}%)
                          </span>
                        </div>
                      )}
                      
                      {dynamicPricing?.hasDynamicPricing ? (
                        <div className="text-xs text-gray-500 mt-1">
                          {dynamicPricing.isMocked ? 'Preço Dinâmico Ativo' : 'Preço Dinâmico'}
                        </div>
                      ) : (
                        <div className="text-xs text-gray-500 mt-1">Preço Base</div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {event.name}
              </h1>
              
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                {event.description}
              </p>

              {/* Event Info */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-xl">
                  <Calendar className="w-6 h-6 text-blue-600" />
                  <div>
                    <p className="font-semibold text-gray-900">Data</p>
                    <p className="text-gray-600">
                      {new Date(event.date).toLocaleDateString('pt-BR', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 bg-purple-50 rounded-xl">
                  <DollarSign className="w-6 h-6 text-purple-600" />
                  <div>
                    <p className="font-semibold text-gray-900">
                      {dynamicPricing?.hasDynamicPricing ? 'Preço Atual' : 'Preço'}
                    </p>
                    <p className="text-gray-600">${currentPrice}</p>
                    {dynamicPricing?.hasDynamicPricing && basePrice !== currentPrice && (
                      <p className="text-xs text-gray-500">Base: ${basePrice}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 bg-pink-50 rounded-xl">
                  <Users className="w-6 h-6 text-pink-600" />
                  <div>
                    <p className="font-semibold text-gray-900">Capacidade</p>
                    <p className="text-gray-600">500 pessoas</p>
                  </div>
                </div>
              </div>

              {/* Dynamic Pricing Info */}
              {dynamicPricing?.hasDynamicPricing && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mb-8 p-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl border border-yellow-200"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <Zap className="w-5 h-5 text-yellow-600" />
                    <h3 className="font-semibold text-gray-900">Preço Dinâmico Ativo</h3>
                    {dynamicPricing.isMocked && (
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                        Sistema Inteligente
                      </span>
                    )}
                  </div>
                  
                  <p className="text-gray-700 mb-4">
                    O preço deste evento está sendo ajustado automaticamente com base em fatores como demanda, 
                    ritmo de vendas e condições especiais.
                  </p>
                  
                  {/* Fatores de Preço */}
                  {dynamicPricing.priceFactors && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="bg-white/70 p-3 rounded-lg">
                        <h4 className="font-semibold text-gray-800 text-sm mb-1">📈 Ritmo de Vendas</h4>
                        <p className="text-gray-600 text-xs">{dynamicPricing.priceFactors.salesPace}</p>
                      </div>
                      
                      <div className="bg-white/70 p-3 rounded-lg">
                        <h4 className="font-semibold text-gray-800 text-sm mb-1">⏰ Horários de Pico</h4>
                        <p className="text-gray-600 text-xs">{dynamicPricing.priceFactors.peakHours}</p>
                      </div>
                      
                      <div className="bg-white/70 p-3 rounded-lg">
                        <h4 className="font-semibold text-gray-800 text-sm mb-1">🌤️ Impacto do Clima</h4>
                        <p className="text-gray-600 text-xs">{dynamicPricing.priceFactors.weatherImpact}</p>
                      </div>
                      
                      {dynamicPricing.priceFactors.specialFactors && (
                        <div className="bg-white/70 p-3 rounded-lg">
                          <h4 className="font-semibold text-gray-800 text-sm mb-1">⭐ Fatores Especiais</h4>
                          <div className="flex flex-wrap gap-1">
                            {dynamicPricing.priceFactors.specialFactors.map((factor, index) => (
                              <span key={index} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                                {factor}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                  
                  {priceChange > 0 && (
                    <div className="flex items-center gap-2 text-red-700 bg-red-50 p-3 rounded-lg">
                      <AlertCircle className="w-4 h-4" />
                      <span className="text-sm">
                        {dynamicPricing.priceFactors?.demandLevel === 'high' 
                          ? 'Preço aumentado devido à alta demanda. Garanta já o seu ingresso!' 
                          : 'Preço ajustado com base nas condições atuais do evento.'}
                      </span>
                    </div>
                  )}
                  
                  {priceChange < 0 && (
                    <div className="flex items-center gap-2 text-green-700 bg-green-50 p-3 rounded-lg">
                      <TrendingUp className="w-4 h-4 rotate-180" />
                      <span className="text-sm">
                        {dynamicPricing.priceFactors?.demandLevel === 'low' 
                          ? 'Preço promocional ativo! Aproveite esta oportunidade especial.' 
                          : 'Preço reduzido! Aproveite esta oportunidade especial.'}
                      </span>
                    </div>
                  )}
                </motion.div>
              )}

              {/* CTA Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 flex items-center justify-center gap-3 text-lg shadow-lg hover:shadow-xl"
              >
                <DollarSign className="w-6 h-6" />
                Comprar Ingresso - ${currentPrice}
                {dynamicPricing?.hasDynamicPricing && (
                  <Zap className="w-5 h-5 text-yellow-300" />
                )}
              </motion.button>

              {/* Info Section */}
              <div className="mt-6 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200">
                <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  Como Funcionam os Preços Dinâmicos?
                </h3>
                <ul className="text-gray-600 space-y-1 text-sm">
                  <li>• Os preços se ajustam automaticamente baseado na demanda</li>
                  <li>• Fatores como horário, clima e disponibilidade influenciam o valor</li>
                  <li>• Transparência total sobre as mudanças de preço</li>
                  <li>• Você sempre paga o preço justo para o momento da compra</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}