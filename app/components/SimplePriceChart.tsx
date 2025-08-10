'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ProductPricing } from '@/lib/mockDynamicPricingData';

interface SimplePriceChartProps {
  products: ProductPricing[];
  selectedProductId?: string | null;
  timeRange: string;
}

export default function SimplePriceChart({ products, selectedProductId, timeRange }: SimplePriceChartProps) {
  if (!products.length) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Price History</h3>
        <div className="h-80 flex items-center justify-center text-gray-500">
          No data available
        </div>
      </div>
    );
  }

  // Use the first product's price history as the base timeline
  const firstProduct = products[0];
  const chartData = firstProduct.priceHistory.map((historyPoint, index) => {
    const dataPoint: any = {
      time: historyPoint.time
    };

    // Add prices for each product at this time point
    products.forEach(product => {
      if (product.priceHistory[index]) {
        dataPoint[product.name] = product.priceHistory[index].price;
      }
    });

    return dataPoint;
  });

  const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];
  const productsToShow = products; // Always show all products

  console.log('Simple chart data:', chartData.slice(0, 3));
  console.log('Products to show:', productsToShow.map(p => p.name));

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900">
          {timeRange === 'day' ? '24-Hour' : timeRange === 'week' ? '7-Day' : '30-Day'} Price History
        </h3>
        <p className="text-sm text-gray-600 mt-1">
          {selectedProductId 
            ? `All events shown • ${products.find(p => p.id === selectedProductId)?.name} highlighted`
            : 'Dynamic pricing across all events'
          }
        </p>
      </div>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis 
              dataKey="time" 
              tick={{ fontSize: 12, fill: '#64748b' }}
              tickLine={{ stroke: '#e2e8f0' }}
            />
            <YAxis 
              tick={{ fontSize: 12, fill: '#64748b' }}
              tickLine={{ stroke: '#e2e8f0' }}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip
              labelStyle={{ color: '#1e293b', fontWeight: 'medium' }}
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
              }}
            />
            
            {productsToShow.map((product, index) => {
              const isSelected = selectedProductId === product.id;
              const isOtherSelected = selectedProductId && !isSelected;
              const color = colors[index % colors.length];
              
              return (
                <Line
                  key={product.id}
                  type="monotone"
                  dataKey={product.name}
                  stroke={color}
                  strokeWidth={isSelected ? 3 : 2}
                  strokeOpacity={isOtherSelected ? 0.3 : 1}
                  dot={{ 
                    fill: color, 
                    strokeWidth: isSelected ? 3 : 2, 
                    r: isSelected ? 4 : 3,
                    fillOpacity: isOtherSelected ? 0.3 : 1
                  }}
                  activeDot={{ 
                    r: isSelected ? 6 : 5, 
                    stroke: color, 
                    strokeWidth: isSelected ? 3 : 2, 
                    fill: 'white' 
                  }}
                />
              );
            })}
          </LineChart>
        </ResponsiveContainer>
      </div>
      
      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-4 mt-4 text-sm">
        {productsToShow.map((product, index) => (
          <div key={product.id} className="flex items-center">
            <div 
              className="w-4 h-0.5 mr-2" 
              style={{ backgroundColor: colors[index % colors.length] }}
            />
            <span className="text-gray-700">{product.name}</span>
            <span className="text-gray-500 ml-2">(${product.currentPrice})</span>
          </div>
        ))}
      </div>
    </div>
  );
}