'use client';

import { Product } from '@/app/page';
import { motion } from 'framer-motion';
import { Calendar, DollarSign, Eye } from 'lucide-react';
import Link from 'next/link';

interface EventCardProps {
  event: Product;
  index: number;
}

export default function EventCard({ event, index }: EventCardProps) {


  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, y: -5 }}
      className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300"
    >
      {/* Category Badge */}
      {/* <div className="absolute top-4 left-4 z-10">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-blue-500 to-purple-600 text-white">
          Categoria
        </span>
      </div> */}

      {/* Event Image */}
      <div className="relative overflow-hidden">
        <img
          src="https://images.pexels.com/photos/2608517/pexels-photo-2608517.jpeg?auto=compress&cs=tinysrgb&w=800"
          alt={event.name}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      </div>

      {/* Event Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
          {event.name}
        </h3>
        
        <div className="flex items-center gap-4 mb-4 text-gray-600">
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span className="text-sm">
       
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
            </span>
          </div>
          
          <div className="flex items-center gap-1">
            <DollarSign className="w-4 h-4" />
            <span className="text-sm font-semibold">${event.current_price}</span>
          </div>
        </div>

        {/* Action Button */}
        <Link href={`/event/${event.id}`}>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-2"
          >
            <Eye className="w-4 h-4" />
            View Details
          </motion.button>
        </Link>
      </div>
    </motion.div>
  );
}