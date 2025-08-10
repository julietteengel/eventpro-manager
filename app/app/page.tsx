'use client';

import { useState, useMemo } from 'react';
import { Zap, DollarSign, TrendingUp, Activity, Filter, Cloud, Sun, CloudRain } from 'lucide-react';
import { generateDynamicPricingData, generatePriceHistory } from '@/lib/mockDynamicPricingData';
import { getWeatherScenario } from '@/lib/weatherScenarios';
import DashboardKPICard from '@/components/DashboardKPICard';
import DynamicPricingCard from '@/components/DynamicPricingCard';
import PricingFactorsPanel from '@/components/PricingFactorsPanel';
import SimplePriceChart from '@/components/SimplePriceChart';
import ActiveFactorsCard from '@/components/ActiveFactorsCard';

type TimeRange = 'day' | 'week' | 'month';

export default function HomePage() {
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [timeRange, setTimeRange] = useState<TimeRange>('day');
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

  const getConfidenceDescription = (level: string) => {
    switch (level.toLowerCase()) {
      case 'high':
        return 'Strong data patterns • Reliable recommendations';
      case 'medium':
        return 'Good data • Some uncertainty in patterns';
      case 'low':
        return 'Limited data • Recommendations may vary';
      default:
        return 'Based on available data patterns';
    }
  };

  // Get weather for Berlin venue
  const berlinWeather = getWeatherScenario(pricingData.weatherCondition, 'Berlin, Germany');
  
  const getWeatherIcon = (weather: string) => {
    switch (weather) {
      case 'sunny': return <Sun className="w-4 h-4" />;
      case 'rainy': return <CloudRain className="w-4 h-4" />;
      case 'cloudy': return <Cloud className="w-4 h-4" />;
      case 'stormy': return <CloudRain className="w-4 h-4" />;
      default: return <Cloud className="w-4 h-4" />;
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

        {/* Venue & Weather Banner */}
        <div className="mt-4 space-y-3">
          {/* Venue Info */}
          <div className="p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  🏢
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Event Venue - Berlin, Germany</h3>
                  <p className="text-sm text-gray-600">{
                    timeRange === 'day' ? `${pricingData.products.length} events scheduled today` :
                    timeRange === 'week' ? `${pricingData.products.length} events this week` :
                    `${pricingData.products.length} events this month`
                  }</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-lg font-bold text-blue-600">
                  {pricingData.activePricingEvents}
                </span>
                <p className="text-xs text-gray-500">Active Factors</p>
              </div>
            </div>
          </div>
          
          {/* Weather Info - Only show for today's view */}
          {timeRange === 'day' && (
            <div className="p-3 bg-gradient-to-r from-gray-50 to-slate-50 rounded-lg border border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {getWeatherIcon(pricingData.weatherCondition)}
                  <div>
                    <h3 className="font-medium text-gray-900">Berlin Weather Today</h3>
                    <p className="text-sm text-gray-600">{berlinWeather.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-lg font-bold text-gray-700">
                    {berlinWeather.priceMultiplier > 1 ? '+' : ''}
                    {((berlinWeather.priceMultiplier - 1) * 100).toFixed(0)}%
                  </span>
                  <p className="text-xs text-gray-500">Price Impact</p>
                </div>
              </div>
            </div>
          )}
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
          {(() => {
            // Helper function to get subtitle based on time range
            const getSubtitle = () => {
              if (timeRange === 'day') {
                const dayType = pricingData.isHoliday ? 'Holiday' : pricingData.isWeekend ? 'Weekend' : 'Weekday';
                return `${pricingData.weatherCondition} • ${dayType}`;
              }
              if (timeRange === 'week') {
                return '7-day trend • Weekdays + weekends';
              }
              return '30-day analysis • Long-term patterns';
            };

            // Helper function to get tooltip based on time range
            const getTooltip = () => {
              if (timeRange === 'day') {
                const demandDesc = pricingData.currentDemand === 'high' ? 'prices increase due to high bookings' :
                                 pricingData.currentDemand === 'low' ? 'prices decrease to attract customers' :
                                 'moderate booking activity';
                const weatherDesc = pricingData.weatherCondition === 'sunny' ? 'boosts outdoor events' :
                                  pricingData.weatherCondition === 'rainy' ? 'reduces outdoor demand' :
                                  'neutral impact';
                const dayDesc = pricingData.isHoliday ? 'Holiday premium active' : 
                               pricingData.isWeekend ? 'Weekend rates apply' : 'Weekday pricing';
                return `Current market state: ${pricingData.currentDemand.toUpperCase()} demand (${demandDesc}), ${pricingData.weatherCondition} weather (${weatherDesc}), ${dayDesc}.`;
              }
              if (timeRange === 'week') {
                return `Weekly analysis: ${pricingData.currentDemand.toUpperCase()} demand trend over the past 7 days, including both weekday and weekend patterns. Weather and seasonal factors averaged across the period.`;
              }
              return `Monthly overview: ${pricingData.currentDemand.toUpperCase()} demand pattern for the past 30 days, showing seasonal trends and long-term market conditions across all venues.`;
            };

            return (
              <DashboardKPICard
                title="Market Conditions"
                value={pricingData.currentDemand.toUpperCase()}
                icon={Zap}
                subtitle={getSubtitle()}
                tooltip={getTooltip()}
              />
            );
          })()}
        </div>

        {/* AI Analysis Card */}
        {pricingData.aiAnalysis && (
          <div className="mb-8 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl border border-purple-200 p-6 shadow-sm">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                🤖
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">AI Analysis Summary</h3>
                <p className="text-sm text-purple-600">
                  Confidence: {pricingData.aiAnalysis.confidenceLevel.toUpperCase()}
                </p>
                <p className="text-xs text-purple-500 mt-1">
                  {getConfidenceDescription(pricingData.aiAnalysis.confidenceLevel)}
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Key Insights</h4>
                <div className="space-y-2">
                  {pricingData.aiAnalysis.keyInsights.map((insight, index) => (
                    <div key={index} className="text-sm text-gray-700 flex items-start">
                      <span className="mr-2">•</span>
                      <span>{insight}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Pricing Rationale</h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {pricingData.aiAnalysis.pricingRationale}
                </p>
              </div>
            </div>
          </div>
        )}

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
                isSelected={selectedProduct === product.id}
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
              const product = pricingData.products.find(p => p.id === selectedProduct);
              if (!product) return null;
              
              return (
                <div className="space-y-6">
                  {/* Event-Specific AI Analysis */}
                  {product.profile && (
                    <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-200 p-6">
                      <div className="flex items-center mb-4">
                        <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center mr-3">
                          🎯
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">Event-Specific Analysis</h3>
                          <p className="text-sm text-indigo-600">
                            Tailored insights for this specific event type
                          </p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-medium text-gray-900 mb-3">Event Profile</h4>
                          <div className="space-y-2 text-sm">
                            <p><strong>🎯 Audience:</strong> {product.profile.audience}</p>
                            <p><strong>📍 Venue:</strong> {product.profile.venue_type}</p>
                            <p><strong>📅 Peak Days:</strong> {product.profile.peak_days.join(', ')}</p>
                            <p><strong>⏰ Peak Hours:</strong> {product.profile.peak_hours.join(', ')}</p>
                            <p><strong>📂 Category:</strong> {product.profile.event_category}</p>
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-medium text-gray-900 mb-3">Pricing Intelligence</h4>
                          <p className="text-sm text-gray-700 leading-relaxed">
                            This {product.profile.event_category} event targets {product.profile.audience} with {product.profile.venue_type} venue requirements. 
                            Weather sensitivity is {product.profile.venue_type === 'outdoor' ? 'HIGH (2x impact)' : product.profile.venue_type === 'indoor' ? 'LOW (0.5x impact)' : 'MODERATE (1.2x impact)'}.
                            Optimal timing: {product.profile.peak_days.join('/')} during {product.profile.peak_hours.join(' or ')}.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* AI Analysis for this Event */}
                  {product.eventAnalysis && (
                    <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl border border-green-200 p-6">
                      <div className="flex items-center mb-4">
                        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                          🤖
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">AI Pricing Analysis</h3>
                          <p className="text-sm text-green-600">
                            Confidence: {product.eventAnalysis.confidence.toUpperCase()}
                          </p>
                          <p className="text-xs text-green-500 mt-1">
                            {getConfidenceDescription(product.eventAnalysis.confidence)}
                          </p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-medium text-gray-900 mb-3">Market Insights</h4>
                          <div className="space-y-2">
                            {product.eventAnalysis.insights.map((insight, index) => (
                              <div key={index} className="text-sm text-gray-700 flex items-start">
                                <span className="mr-2">•</span>
                                <span>{insight}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-medium text-gray-900 mb-3">AI Recommendation</h4>
                          <p className="text-sm text-gray-700 leading-relaxed">
                            {product.eventAnalysis.recommendation}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                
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