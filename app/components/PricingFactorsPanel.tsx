'use client';

import { Sun, CloudRain, Users, Calendar, Clock, TrendingUp, TrendingDown } from 'lucide-react';
import { DynamicPricingDashboard } from '@/lib/mockDynamicPricingData';

interface PricingFactorsPanelProps {
  data: DynamicPricingDashboard;
  timeRange: 'day' | 'week' | 'month';
}

export default function PricingFactorsPanel({ data, timeRange }: PricingFactorsPanelProps) {
  const getWeatherIcon = () => {
    switch (data.weatherCondition) {
      case 'sunny': return <Sun className="w-5 h-5 text-yellow-500" />;
      case 'rainy': return <CloudRain className="w-5 h-5 text-blue-500" />;
      case 'cloudy': return <CloudRain className="w-5 h-5 text-gray-500" />;
      default: return <Sun className="w-5 h-5 text-gray-500" />;
    }
  };

  const getDemandColor = () => {
    switch (data.currentDemand) {
      case 'high': return 'text-red-600 bg-red-50';
      case 'medium': return 'text-yellow-600 bg-yellow-50';
      case 'low': return 'text-green-600 bg-green-50';
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900">
          {timeRange === 'day' ? 'Current Market Conditions' : 
           timeRange === 'week' ? 'This Week\'s Trends' : 
           'Monthly Overview'}
        </h3>
        <p className="text-sm text-gray-600 mt-1">
          {timeRange === 'day' ? 'Real-time factors affecting pricing today' :
           timeRange === 'week' ? 'Key trends and patterns over the past 7 days' :
           'Monthly performance and seasonal impacts'}
        </p>
      </div>

      {/* Conditions */}
      {timeRange === 'day' ? (
        <div>
          <h4 className="font-medium text-gray-900 mb-4">Current Market Conditions</h4>
          <div className="grid grid-cols-2 gap-4 mb-6">
            {/* Weather */}
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center mb-2">
                {getWeatherIcon()}
                <span className="ml-2 font-medium text-gray-900 capitalize">
                  {data.weatherCondition}
                </span>
              </div>
              <p className="text-xs text-gray-600">
                {data.weatherCondition === 'sunny' ? 'Boosting outdoor activity prices' :
                 data.weatherCondition === 'rainy' ? 'Reducing outdoor demand' :
                 'Neutral weather impact'}
              </p>
            </div>

            {/* Demand */}
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center mb-2">
                <Users className="w-5 h-5 text-blue-500" />
                <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium capitalize ${getDemandColor()}`}>
                  {data.currentDemand} Demand
                </span>
              </div>
              <p className="text-xs text-gray-600">
                {data.currentDemand === 'high' ? 'High booking activity driving prices up' :
                 data.currentDemand === 'medium' ? 'Moderate booking activity' :
                 'Lower demand enabling competitive pricing'}
              </p>
            </div>

            {/* Holiday Status */}
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center mb-2">
                <Calendar className="w-5 h-5 text-purple-500" />
                <span className="ml-2 font-medium text-gray-900">
                  {data.isHoliday ? 'Holiday Period' : data.isWeekend ? 'Weekend' : 'Weekday'}
                </span>
              </div>
              <p className="text-xs text-gray-600">
                {data.isHoliday ? 'Holiday premium pricing in effect' : 
                 data.isWeekend ? 'Weekend rates apply' : 
                 'Standard weekday pricing'}
              </p>
            </div>

            {/* Peak Hours */}
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center mb-2">
                <Clock className="w-5 h-5 text-orange-500" />
                <span className="ml-2 font-medium text-gray-900">
                  {data.isPeakHours ? 'Peak Hours' : 'Off-Peak Hours'}
                </span>
              </div>
              <p className="text-xs text-gray-600">
                {data.isPeakHours ? 'High-demand time slot surcharge' : 'Standard time slot pricing'}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="mb-6">
          <h4 className="font-medium text-gray-900 mb-4">
            {timeRange === 'week' ? 'Weekly Trends' : 'Monthly Patterns'}
          </h4>
          <div className="grid grid-cols-1 gap-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <h5 className="font-medium text-gray-900 mb-2">
                {timeRange === 'week' ? 'Strongest Pricing Factors' : 'Seasonal Impact'}
              </h5>
              <p className="text-sm text-gray-600">
                {timeRange === 'week' 
                  ? 'Weather variations and weekend demand patterns drove the majority of price changes.'
                  : 'Seasonal trends, holidays, and long-term demand patterns influenced monthly pricing strategy.'
                }
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Global Impact Metrics */}
      <div className="border-t border-gray-100 pt-6">
        <h4 className="font-medium text-gray-900 mb-4">Global Price Impact</h4>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Average Price Change</span>
            <div className="flex items-center">
              {data.globalPriceChange > 0 ? 
                <TrendingUp className="w-4 h-4 text-green-600 mr-1" /> :
                <TrendingDown className="w-4 h-4 text-red-600 mr-1" />
              }
              <span className={`font-medium ${data.globalPriceChange > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {data.globalPriceChange > 0 && '+'}{data.globalPriceChange.toFixed(1)}%
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Revenue Lift (24h)</span>
            <span className="font-medium text-green-600">
              +${data.totalRevenueLift.toLocaleString()}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Active Pricing Events</span>
            <span className="font-medium text-blue-600">
              {data.activePricingEvents} factors
            </span>
          </div>
        </div>
      </div>

      {/* AI Recommendation */}
      <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
        <h4 className="font-medium text-gray-900 mb-2">🤖 AI Recommendation</h4>
        <p className="text-sm text-gray-700">
          {data.globalPriceChange > 10 
            ? "Strong market conditions detected. Consider raising max price limits for high-demand events."
            : data.globalPriceChange < -10
            ? "Weak demand period. Consider promotional pricing or bundle deals to drive bookings."
            : "Market conditions are stable. Current pricing strategy is optimal."}
        </p>
      </div>
    </div>
  );
}