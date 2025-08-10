'use client';

import { useState, useMemo } from 'react';
import { Zap, DollarSign, TrendingUp, Activity, Filter, Cloud, Sun, CloudRain } from 'lucide-react';
import { generateDynamicPricingData, generatePriceHistory } from '@/lib/mockDynamicPricingData';
import { weatherScenarios, getWeatherScenario } from '@/lib/weatherScenarios';
import DashboardKPICard from '@/components/DashboardKPICard';
import DynamicPricingCard from '@/components/DynamicPricingCard';
import PricingFactorsPanel from '@/components/PricingFactorsPanel';
import SimplePriceChart from '@/components/SimplePriceChart';
import ActiveFactorsCard from '@/components/ActiveFactorsCard';

type TimeRange = 'day' | 'week' | 'month';

export default function DashboardPage() {
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [timeRange, setTimeRange] = useState<TimeRange>('day');
  const [weatherScenario, setWeatherScenario] = useState('sunny');
  
  // Generate stable data for each time range - each range has its own consistent data
  const pricingData = useMemo(() => {
    return generateDynamicPricingData(timeRange);
  }, [timeRange]); // Each time range gets its own stable data

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(value);
  };

  const handleProductClick = (productId: string) => {
    setSelectedProduct(selectedProduct === productId ? null : productId);
  };

  const refreshData = () => {
    // Force re-render with new data
    setTimeRange(prev => prev);
    window.location.reload();
  };

  const currentWeatherScenario = getWeatherScenario(weatherScenario);
  
  const getWeatherIcon = (weather: string) => {
    switch (weather) {
      case 'sunny': case 'hot': case 'perfect': return <Sun className="w-4 h-4" />;
      case 'rainy': return <CloudRain className="w-4 h-4" />;
      case 'windy': return <Cloud className="w-4 h-4" />;
      default: return <Sun className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dynamic Pricing Dashboard</h1>
            <p className="text-gray-600 mt-1">Real-time price optimization based on market conditions</p>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Time Range Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <div className="flex rounded-lg border border-gray-300 overflow-hidden">
                {(['day', 'week', 'month'] as TimeRange[]).map((range) => (
                  <button
                    key={range}
                    onClick={() => setTimeRange(range)}
                    className={`px-3 py-1.5 text-sm font-medium capitalize transition-colors ${
                      timeRange === range
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Weather Info Banner */}
        <div className="mt-4 p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {getWeatherIcon(weatherScenario)}
              <div>
                <h3 className="font-medium text-gray-900">{currentWeatherScenario.description}</h3>
                <p className="text-sm text-gray-600">{currentWeatherScenario.impact}</p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-lg font-bold text-blue-600">
                {currentWeatherScenario.priceMultiplier > 1 ? '+' : ''}
                {((currentWeatherScenario.priceMultiplier - 1) * 100).toFixed(0)}%
              </span>
              <p className="text-xs text-gray-500">Price Impact</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Dynamic Pricing KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <DashboardKPICard
            title="Avg Price Change"
            value={`${pricingData.globalPriceChange > 0 ? '+' : ''}${pricingData.globalPriceChange.toFixed(1)}%`}
            change={pricingData.globalPriceChange}
            icon={TrendingUp}
            subtitle="Across all events"
            tooltip="Shows the average price change across all events compared to base prices. Positive means prices are higher due to demand/weather, negative means discounted pricing to attract customers."
          />
          <DashboardKPICard
            title="Revenue Lift"
            value={formatCurrency(pricingData.totalRevenueLift)}
            change={pricingData.revenueLiftPercentage}
            icon={DollarSign}
            subtitle="From dynamic pricing"
            tooltip="Additional revenue generated by dynamic pricing compared to fixed pricing. This shows how much extra money is earned by adjusting prices based on market conditions."
          />
          <ActiveFactorsCard
            factors={pricingData.activeFactorDetails}
            count={pricingData.activePricingEvents}
          />
          <DashboardKPICard
            title="Market Conditions"
            value={pricingData.currentDemand.toUpperCase()}
            icon={Zap}
            subtitle={`${pricingData.weatherCondition} • ${pricingData.isHoliday ? 'Holiday' : 'Regular'}`}
            tooltip={`Current market state: ${pricingData.currentDemand.toUpperCase()} demand (${
              pricingData.currentDemand === 'high' ? 'prices increase due to high bookings' :
              pricingData.currentDemand === 'low' ? 'prices decrease to attract customers' :
              'moderate booking activity'
            }), ${pricingData.weatherCondition} weather (${
              pricingData.weatherCondition === 'sunny' ? 'boosts outdoor events' :
              pricingData.weatherCondition === 'rainy' ? 'reduces outdoor demand' :
              'neutral impact'
            }), ${pricingData.isHoliday ? 'Holiday premium active' : 'Regular day pricing'}.`}
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <SimplePriceChart 
              products={pricingData.products}
              selectedProductId={selectedProduct}
              timeRange={timeRange}
            />
          </div>
          <PricingFactorsPanel data={pricingData} timeRange={timeRange} />
        </div>

        {/* Products Grid */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Event Pricing Overview</h3>
            <p className="text-sm text-gray-600 mt-1">
              Click on any event to see detailed price history and factors
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pricingData.products.map((product) => (
              <DynamicPricingCard
                key={product.id}
                product={product}
                onClick={handleProductClick}
              />
            ))}
          </div>
        </div>

        {/* Selected Product Details */}
        {selectedProduct && (
          <div className="mt-8 bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900">
                {pricingData.products.find(p => p.id === selectedProduct)?.name} - Detailed Analysis
              </h3>
            </div>
            
            {(() => {
              const product = pricingData.products.find(p => p.id === selectedProduct)!;
              return (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Factors Detail */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Active Pricing Factors</h4>
                    <div className="space-y-3">
                      {product.factors.filter(f => f.isActive).map((factor, index) => (
                        <div key={index} className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-gray-900">{factor.name}</span>
                            <span className={`font-bold ${factor.type === 'increase' ? 'text-green-600' : 'text-red-600'}`}>
                              {factor.type === 'increase' ? '+' : '-'}{factor.impact.toFixed(1)}%
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">{factor.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Price Calculation */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Price Calculation</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Base Price:</span>
                        <span className="font-medium">${product.basePrice}</span>
                      </div>
                      {product.factors.filter(f => f.isActive).map((factor, index) => (
                        <div key={index} className="flex justify-between">
                          <span className="text-gray-600">{factor.name}:</span>
                          <span className={`font-medium ${factor.type === 'increase' ? 'text-green-600' : 'text-red-600'}`}>
                            {factor.type === 'increase' ? '+' : '-'}${Math.round(product.basePrice * factor.impact / 100)}
                          </span>
                        </div>
                      ))}
                      <hr className="my-2" />
                      <div className="flex justify-between text-base font-bold">
                        <span>Current Price:</span>
                        <span>${product.currentPrice}</span>
                      </div>
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>Price Range:</span>
                        <span>${product.minPrice} - ${product.maxPrice}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        )}
      </div>
    </div>
  );
}