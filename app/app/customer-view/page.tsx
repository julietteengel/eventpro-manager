'use client';

import { motion } from 'framer-motion';
import { ShoppingCart, TrendingUp, Users } from 'lucide-react';
import CustomerEventCard from '@/components/CustomerEventCard';
import { mockEvents } from '@/lib/mockData';

export default function CustomerViewPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="container mx-auto px-4 pt-8 pb-12"
      >
        <div className="text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center">
              <ShoppingCart className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
              Eventos Disponíveis
            </h1>
          </div>
          <p className="text-gray-600 text-lg md:text-xl mb-8">
            Descubra eventos incríveis com preços dinâmicos e inteligentes
          </p>
          
          {/* Stats */}
          <div className="flex items-center justify-center gap-8 text-center">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-500" />
              <span className="text-gray-700">
                <strong className="text-green-600">Preços</strong> Dinâmicos
              </span>
            </div>
            <div className="hidden sm:block w-px h-6 bg-gray-300"></div>
            <div className="text-gray-700">
              <strong className="text-blue-600">{mockEvents.length}</strong> Eventos Disponíveis
            </div>
            <div className="hidden sm:block w-px h-6 bg-gray-300"></div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-purple-500" />
              <span className="text-gray-700">
                <strong className="text-purple-600">Melhor</strong> Experiência
              </span>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Events Grid */}
      <main className="container mx-auto px-4 pb-12">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
            Escolha Seu Evento
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockEvents.map((event, index) => (
              <CustomerEventCard key={event.id} event={event} index={index} />
            ))}
          </div>
        </motion.div>

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 max-w-4xl mx-auto"
        >
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Como Funcionam os Preços Dinâmicos?
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-blue-50 rounded-xl">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Demanda em Tempo Real</h4>
                <p className="text-gray-600 text-sm">
                  Os preços se ajustam automaticamente baseado na procura atual pelos ingressos
                </p>
              </div>
              
              <div className="text-center p-6 bg-green-50 rounded-xl">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Fatores Especiais</h4>
                <p className="text-gray-600 text-sm">
                  Horários de pico, feriados e disponibilidade limitada influenciam os valores
                </p>
              </div>
              
              <div className="text-center p-6 bg-purple-50 rounded-xl">
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ShoppingCart className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Transparência Total</h4>
                <p className="text-gray-600 text-sm">
                  Você sempre sabe por que o preço está mais alto ou mais baixo que o normal
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}