'use client';

import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface ProductTrendCardProps {
  id: string;
  name: string;
  currentPrice: number;
  bookingsToday: number;
  trend: 'up' | 'down' | 'stable';
  trendValue: number;
  sparklineData: number[];
  onClick?: (id: string) => void;
}

export default function ProductTrendCard({
  id,
  name,
  currentPrice,
  bookingsToday,
  trend,
  trendValue,
  sparklineData,
  onClick
}: ProductTrendCardProps) {
  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-green-600" />;
      case 'down':
        return <TrendingDown className="w-4 h-4 text-red-600" />;
      default:
        return <Minus className="w-4 h-4 text-gray-600" />;
    }
  };

  const getTrendColor = () => {
    switch (trend) {
      case 'up':
        return 'text-green-600';
      case 'down':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  // Simple sparkline using CSS
  const maxValue = Math.max(...sparklineData);
  const minValue = Math.min(...sparklineData);
  const range = maxValue - minValue;

  return (
    <div 
      className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer"
      onClick={() => onClick?.(id)}
    >
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-medium text-gray-900 text-sm">{name}</h3>
          <p className="text-2xl font-bold text-gray-900 mt-1">${currentPrice}</p>
        </div>
        <div className="flex items-center">
          {getTrendIcon()}
          <span className={`text-sm font-medium ml-1 ${getTrendColor()}`}>
            {trend !== 'stable' && (trend === 'up' ? '+' : '')}{trendValue}%
          </span>
        </div>
      </div>
      
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-gray-600">Today: {bookingsToday} bookings</span>
      </div>

      {/* Simple sparkline */}
      <div className="flex items-end justify-between h-8 mb-1">
        {sparklineData.map((value, index) => {
          const height = range > 0 ? ((value - minValue) / range) * 100 : 50;
          return (
            <div
              key={index}
              className="bg-blue-200 rounded-sm flex-1 mx-0.5"
              style={{ height: `${Math.max(height, 10)}%` }}
            />
          );
        })}
      </div>
      <p className="text-xs text-gray-500 text-center">Last 7 days</p>
    </div>
  );
}