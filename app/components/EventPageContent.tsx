'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, DollarSign, Users, Zap } from 'lucide-react';
import Link from 'next/link';
import GameModal from '@/components/GameModal';
import { Product } from '@/app/page';

interface EventPageContentProps {
  event: Product;
}

export default function EventPageContent({ event }: EventPageContentProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          className="container mx-auto px-4 pt-8 pb-6"
        >
          <Link href="/" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold">
            <ArrowLeft className="w-5 h-5" />
            Back to Events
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
                  src="https://images.pexels.com/photos/2608517/pexels-photo-2608517.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt={event.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Category Badge */}
                {/* <div className="absolute top-6 left-6">
                  <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold bg-white/90 text-gray-900">
                    {event.}
                  </span>
                </div> */}
                
                {/* Price Badge */}
                <div className="absolute bottom-6 right-6">
                  <div className="bg-white/90 backdrop-blur-sm rounded-full px-4 py-2">
                    <span className="text-2xl font-bold text-gray-900">${event.current_price}</span>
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
                      <p className="font-semibold text-gray-900">Date</p>
                      <p className="text-gray-600">
                        {(() => {
                          let dateValue = event.product_event_date;
                          // Se vier como string de número (timestamp)
                          if (typeof dateValue === 'string' && /^\d+$/.test(dateValue)) {
                            return new Date(Number(dateValue)).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            });
                          }
                          // Se vier como número
                          if (typeof dateValue === 'number') {
                            return new Date(dateValue).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            });
                          }
                          // Se vier como string ISO
                          if (typeof dateValue === 'string' && !isNaN(Date.parse(dateValue))) {
                            return new Date(dateValue).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            });
                          }
                          return 'Data inválida';
                        })()}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-4 bg-purple-50 rounded-xl">
                    <DollarSign className="w-6 h-6 text-purple-600" />
                    <div>
                      <p className="font-semibold text-gray-900">Starting Price</p>
                      <p className="text-gray-600">${event.current_price}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-4 bg-pink-50 rounded-xl">
                    <Users className="w-6 h-6 text-pink-600" />
                    <div>
                      <p className="font-semibold text-gray-900">Capacity</p>
                      <p className="text-gray-600">500 people</p>
                    </div>
                  </div>
                </div>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setIsModalOpen(true)}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 flex items-center justify-center gap-3 text-lg shadow-lg hover:shadow-xl"
                >
                  <Zap className="w-6 h-6" />
                  Set Dynamic Pricing
                  <span className="text-blue-200">🚀</span>
                </motion.button>

                {/* Benefits */}
                <div className="mt-6 p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl border border-green-200">
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-green-600" />
                    Why Dynamic Pricing?
                  </h3>
                  <ul className="text-gray-600 space-y-1">
                    <li>• Maximize revenue by up to 25%</li>
                    <li>• Automatically adjust prices based on demand</li>
                    <li>• Optimize for peak hours and special events</li>
                    <li>• Weather-smart pricing adjustments</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </main>
      </div>

      {/* Modal */}
      <GameModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        eventName={event.name}
        productId={event.id}
      />
    </>
  );
}