'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ProductComparisonChartProps {
  data: Array<{ name: string; revenue: number; bookings: number; change: number }>;
}

export default function ProductComparisonChart({ data }: ProductComparisonChartProps) {
  const formatTooltip = (value: any, name: string, props: any) => {
    if (name === 'revenue') {
      return [`$${value.toLocaleString()}`, 'Revenue'];
    }
    if (name === 'bookings') {
      return [`${value}`, 'Bookings'];
    }
    return [value, name];
  };

  const formatYAxis = (value: number) => {
    if (value >= 1000) {
      return `$${(value / 1000).toFixed(0)}k`;
    }
    return `$${value}`;
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Product Performance</h3>
        <p className="text-sm text-gray-600 mt-1">
          Revenue comparison by product
        </p>
      </div>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis 
              dataKey="name" 
              tick={{ fontSize: 11, fill: '#64748b' }}
              tickLine={{ stroke: '#e2e8f0' }}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis 
              tick={{ fontSize: 12, fill: '#64748b' }}
              tickLine={{ stroke: '#e2e8f0' }}
              tickFormatter={formatYAxis}
            />
            <Tooltip
              formatter={formatTooltip}
              labelStyle={{ color: '#1e293b', fontWeight: 'medium' }}
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
              }}
            />
            <Bar 
              dataKey="revenue" 
              fill="#3b82f6" 
              radius={[4, 4, 0, 0]}
              opacity={0.8}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      {/* Product changes summary */}
      <div className="mt-4 space-y-2">
        <p className="text-xs text-gray-500 font-medium">Change from last period:</p>
        <div className="flex flex-wrap gap-2">
          {data.map((product) => (
            <div key={product.name} className="flex items-center text-xs">
              <span className="text-gray-600 mr-1">{product.name.split(' ')[0]}:</span>
              <span className={`font-medium ${
                product.change > 0 ? 'text-green-600' : 
                product.change < 0 ? 'text-red-600' : 'text-gray-600'
              }`}>
                {product.change > 0 && '+'}{product.change.toFixed(1)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}