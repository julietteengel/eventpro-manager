'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, TrendingUp } from 'lucide-react';
import EventCard from '@/components/EventCard';

export type Product = {
  base_price: number;
  current_price: number;
  description: string;
  max_price: number;
  min_price: number;
  name: string;
  stock: number;
  id: string;
  product_event_date: Date;
};

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    async function fetchProducts() {
      const graphqlQuery = {
        query: `
          query {
            products {
                name
                description
                base_price
                current_price
                stock
                product_event_date
                max_price
                min_price
                id
            }
          }
        `
      };

      const response = await fetch('http://localhost:4000/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(graphqlQuery),
      });

      const result = await response.json();
      setProducts(result.data.products || []);
    }

    fetchProducts();
  }, []);


  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
      >
        <div className="text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Produtos
            </h1>
          </div>
          <p className="text-gray-600 text-lg mb-6">
            Gerencie seus produtos com precificação dinâmica inteligente
          </p>

          {/* Stats */}
          <div className="flex items-center justify-center gap-8 text-center">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-500" />
              <span className="text-gray-700">
                <strong className="text-green-600">+25%</strong> Aumento de Receita
              </span>
            </div>
            <div className="hidden sm:block w-px h-6 bg-gray-300"></div>
            <div className="text-gray-700">
              <strong className="text-blue-600">{products.length}</strong> Produtos Ativos
            </div>
          </div>
        </div>
      </motion.header>

      {/* Products Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
      >
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Seus Produtos
        </h2>
        {products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, index) => (
              <EventCard key={product.id} event={product} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Nenhum produto encontrado
            </h3>
            <p className="text-gray-600">
              Adicione seus primeiros produtos para começar a usar a precificação dinâmica.
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
}