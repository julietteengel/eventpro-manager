'use client';

import { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { ProductPricing } from '@/lib/mockDynamicPricingData';

interface PriceHistoryChartProps {
  products: ProductPricing[];
  selectedProductId?: string | null;
}

export default function PriceHistoryChart({ products, selectedProductId }: PriceHistoryChartProps) {
  // Transform data for the chart
  const chartData = useMemo(() => {
    if (!products.length) {
      console.log('No products provided to chart');
      return [];
    }
    
    console.log('Products data:', products.map(p => ({ 
      name: p.name, 
      historyLength: p.priceHistory.length,
      sampleHistory: p.priceHistory.slice(0, 3)
    })));
    
    const maxHistoryLength = Math.max(...products.map(p => p.priceHistory.length));
    console.log('Max history length:', maxHistoryLength);
    
    const data = [];
    
    for (let i = 0; i < maxHistoryLength; i++) {
      const dataPoint: any = {};
      
      // Get time from first product that has this index
      const timePoint = products.find(p => p.priceHistory[i])?.priceHistory[i];
      if (timePoint) {
        dataPoint.time = timePoint.time;
      }
      
      // Add price data for each product
      products.forEach(product => {
        if (selectedProductId && product.id !== selectedProductId) return;
        
        if (product.priceHistory[i]) {
          dataPoint[product.name] = product.priceHistory[i].price;
        }
      });
      
      // Only add if we have time and at least one price
      if (dataPoint.time && Object.keys(dataPoint).length > 1) {
        data.push(dataPoint);
      }
    }
    
    console.log('Chart data generated:', data.slice(0, 3));
    return data;
  }, [products, selectedProductId]);

  const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];
  const productsToShow = selectedProductId 
    ? products.filter(p => p.id === selectedProductId)
    : products;

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium text-gray-900 mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center justify-between mb-1">
              <div className="flex items-center">
                <div 
                  className="w-3 h-3 rounded mr-2"
                  style={{ backgroundColor: entry.color }}
                />
                <span className="text-sm text-gray-600">{entry.dataKey}:</span>
              </div>
              <span className="text-sm font-medium ml-2">${entry.value}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900">24-Hour Price History</h3>
        <p className="text-sm text-gray-600 mt-1">
          {selectedProductId 
            ? `Price changes for ${products.find(p => p.id === selectedProductId)?.name}`
            : 'Dynamic pricing across all events'
          }
        </p>
      </div>
      
      <div className="h-80">
        {chartData.length === 0 ? (
          <div className="flex items-center justify-center h-full text-gray-500">
            <div className="text-center">
              <p>No price data available</p>
              <p className="text-sm mt-2">Debug: {products.length} products loaded</p>
            </div>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis 
                dataKey="time" 
                tick={{ fontSize: 12, fill: '#64748b' }}
                tickLine={{ stroke: '#e2e8f0' }}
                interval="preserveStartEnd"
              />
              <YAxis 
                tick={{ fontSize: 12, fill: '#64748b' }}
                tickLine={{ stroke: '#e2e8f0' }}
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip content={<CustomTooltip />} />
            
            {productsToShow.map((product, index) => (
              <g key={product.id}>
                {/* Base price reference line */}
                <ReferenceLine 
                  y={product.basePrice} 
                  stroke={colors[index]} 
                  strokeDasharray="5 5" 
                  strokeOpacity={0.3}
                />
                
                {/* Price line */}
                <Line
                  type="monotone"
                  dataKey={product.name}
                  stroke={colors[index]}
                  strokeWidth={selectedProductId ? 3 : 2}
                  dot={{ 
                    fill: colors[index], 
                    strokeWidth: 2, 
                    r: selectedProductId ? 4 : 2 
                  }}
                  activeDot={{ 
                    r: 6, 
                    stroke: colors[index], 
                    strokeWidth: 2, 
                    fill: 'white' 
                  }}
                />
              </g>
            ))}
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
      
      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-4 mt-4 text-sm">
        {productsToShow.map((product, index) => (
          <div key={product.id} className="flex items-center">
            <div className="flex items-center mr-4">
              <div 
                className="w-4 h-0.5 mr-2" 
                style={{ backgroundColor: colors[index] }}
              />
              <span className="text-gray-700">{product.name}</span>
            </div>
            <div className="flex items-center">
              <div 
                className="w-4 h-0.5 mr-2 opacity-30" 
                style={{ 
                  backgroundColor: colors[index],
                  borderTop: `1px dashed ${colors[index]}`
                }}
              />
              <span className="text-gray-500 text-xs">Base (${product.basePrice})</span>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Stats */}
      {selectedProductId && (
        <div className="mt-6 pt-4 border-t border-gray-100">
          {(() => {
            const product = products.find(p => p.id === selectedProductId)!;
            const currentPrice = product.currentPrice;
            const maxToday = Math.max(...product.priceHistory.map(p => p.price));
            const minToday = Math.min(...product.priceHistory.map(p => p.price));
            
            return (
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-gray-900">${currentPrice}</p>
                  <p className="text-xs text-gray-600">Current Price</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-600">${maxToday}</p>
                  <p className="text-xs text-gray-600">24h High</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-red-600">${minToday}</p>
                  <p className="text-xs text-gray-600">24h Low</p>
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
}