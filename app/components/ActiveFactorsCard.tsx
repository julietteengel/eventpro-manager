'use client';

import { Activity, TrendingUp, TrendingDown } from 'lucide-react';

interface ActiveFactorsCardProps {
  factors: Array<{ name: string; type: 'increase' | 'decrease' }>;
  count: number;
}

export default function ActiveFactorsCard({ factors, count }: ActiveFactorsCardProps) {
  // Debug logging
  console.log('ActiveFactorsCard - factors:', factors, 'count:', count);
  
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow relative group">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 mb-1">Active Factors</p>
          <p className="text-3xl font-bold text-gray-900">{count}</p>
          <p className="text-sm text-gray-500 mt-1">Pricing triggers active</p>
          
          {/* Show first 3 factors */}
          <div className="mt-3 space-y-1">
            {factors && factors.length > 0 ? (
              <>
                {factors.slice(0, 3).map((factor, index) => (
                  <div key={index} className="flex items-center justify-between text-xs">
                    <span className="text-gray-600 truncate flex-1">{factor.name}</span>
                    <div className="flex items-center ml-2">
                      {factor.type === 'increase' ? (
                        <TrendingUp className="w-3 h-3 text-green-600" />
                      ) : (
                        <TrendingDown className="w-3 h-3 text-red-600" />
                      )}
                      <span className={`ml-1 font-medium ${
                        factor.type === 'increase' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {factor.type === 'increase' ? '↑' : '↓'}
                      </span>
                    </div>
                  </div>
                ))}
                {factors.length > 3 && (
                  <p className="text-xs text-gray-400">+{factors.length - 3} more factors</p>
                )}
              </>
            ) : (
              <div className="text-xs text-gray-400 italic">
                No active factors detected
              </div>
            )}
          </div>
        </div>
        
        <div className="ml-4">
          <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
            <Activity className="w-6 h-6 text-blue-600" />
          </div>
        </div>
      </div>
      
      {/* Enhanced Tooltip showing all factors */}
      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-4 py-3 bg-gray-800 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 w-72">
        <div className="mb-2 font-medium text-center">All Active Pricing Factors</div>
        <div className="space-y-1 max-h-40 overflow-y-auto">
          {factors.map((factor, index) => (
            <div key={index} className="flex items-center justify-between text-xs">
              <span className="truncate flex-1">{factor.name}</span>
              <span className={`ml-2 px-1.5 py-0.5 rounded text-xs font-medium ${
                factor.type === 'increase' 
                  ? 'bg-green-600 text-white' 
                  : 'bg-red-600 text-white'
              }`}>
                {factor.type === 'increase' ? '↑ UP' : '↓ DOWN'}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-2 pt-2 border-t border-gray-600 text-xs text-gray-300 text-center">
          These conditions are currently influencing event prices
        </div>
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800"></div>
      </div>
    </div>
  );
}