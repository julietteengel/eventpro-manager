'use client';

import { TrendingUp, TrendingDown, Zap, Sun, CloudRain, Users, Calendar } from 'lucide-react';
import { ProductPricing, PricingFactor } from '@/lib/mockDynamicPricingData';

interface DynamicPricingCardProps {
  product: ProductPricing;
  onClick?: (id: string) => void;
  isSelected?: boolean;
}

export default function DynamicPricingCard({ product, onClick, isSelected = false }: DynamicPricingCardProps) {
  const priceChangeColor = product.priceChange > 0 ? 'text-green-600' : 
                          product.priceChange < 0 ? 'text-red-600' : 'text-gray-600';
  
  const getFactorIcon = (factor: PricingFactor) => {
    if (factor.name.includes('Weather')) {
      return factor.name.includes('Sunny') ? <Sun className="w-3 h-3" /> : <CloudRain className="w-3 h-3" />;
    }
    if (factor.name.includes('Demand')) {
      return <Users className="w-3 h-3" />;
    }
    if (factor.name.includes('Holiday')) {
      return <Calendar className="w-3 h-3" />;
    }
    return <Zap className="w-3 h-3" />;
  };

  return (
    <div 
      className={`bg-white rounded-lg border p-4 hover:shadow-md transition-all cursor-pointer ${
        isSelected 
          ? 'border-blue-500 ring-2 ring-blue-200 shadow-md' 
          : 'border-gray-200'
      }`}
      onClick={() => onClick?.(product.id)}
    >
      {/* Header */}
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-medium text-gray-900 text-sm">{product.name}</h3>
          <p className="text-xs text-gray-500">{product.location}</p>
          <p className="text-xs text-gray-500">Base: ${product.basePrice}</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-gray-900">${product.currentPrice}</p>
          <div className="flex items-center justify-end">
            {product.priceChange > 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : 
             product.priceChange < 0 ? <TrendingDown className="w-3 h-3 mr-1" /> : null}
            <span className={`text-xs font-medium ${priceChangeColor}`}>
              {product.priceChange > 0 && '+'}{product.priceChange.toFixed(1)}%
            </span>
          </div>
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-3">
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>Min: ${product.minPrice}</span>
          <span>Max: ${product.maxPrice}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-1.5">
          <div 
            className="bg-blue-500 h-1.5 rounded-full relative"
            style={{ 
              width: `${((product.currentPrice - product.minPrice) / (product.maxPrice - product.minPrice)) * 100}%` 
            }}
          >
            <div className="absolute right-0 -top-1 w-3 h-3 bg-blue-600 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Active Factors */}
      <div className="space-y-1 relative group">
        <p className="text-xs font-medium text-gray-600">Active Factors:</p>
        {product.factors.filter(f => f.isActive).slice(0, 3).map((factor, index) => (
          <div key={index} className="flex items-center justify-between text-xs">
            <div className="flex items-center">
              <span className={factor.type === 'increase' ? 'text-green-600' : 'text-red-600'}>
                {getFactorIcon(factor)}
              </span>
              <span className="ml-1 text-gray-600">{factor.name}</span>
            </div>
            <span className={`font-medium ${factor.type === 'increase' ? 'text-green-600' : 'text-red-600'}`}>
              {factor.type === 'increase' ? '+' : '-'}{factor.impact.toFixed(1)}%
            </span>
          </div>
        ))}
        {product.factors.filter(f => f.isActive).length > 3 && (
          <>
            <p className="text-xs text-gray-400 cursor-help">
              +{product.factors.filter(f => f.isActive).length - 3} more factors
            </p>
            
            {/* Tooltip showing all additional factors */}
            <div className="absolute bottom-full left-0 mb-2 px-3 py-2 bg-gray-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 w-64">
              <div className="mb-2 font-medium">All Active Factors:</div>
              <div className="space-y-1 max-h-32 overflow-y-auto">
                {product.factors.filter(f => f.isActive).map((factor, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="truncate flex-1">{factor.name}</span>
                    <span className={`ml-2 font-medium ${factor.type === 'increase' ? 'text-green-400' : 'text-red-400'}`}>
                      {factor.type === 'increase' ? '+' : '-'}{factor.impact.toFixed(1)}%
                    </span>
                  </div>
                ))}
              </div>
              <div className="absolute top-full left-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800"></div>
            </div>
          </>
        )}
      </div>

      {/* Price Impact Visual */}
      <div className="mt-3 pt-3 border-t border-gray-100">
        <p className="text-xs text-gray-500 mb-1">Price Calculation</p>
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-gray-600">Base Price:</span>
            <span className="font-medium">${product.basePrice}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-gray-600">Adjustments:</span>
            <span className={`font-medium ${product.priceChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {product.priceChange >= 0 ? '+' : ''}${product.currentPrice - product.basePrice}
            </span>
          </div>
          <div className="flex justify-between text-xs font-bold border-t border-gray-200 pt-1">
            <span>Final Price:</span>
            <span>${product.currentPrice}</span>
          </div>
        </div>
      </div>
    </div>
  );
}