import React from 'react';
import { TrendingUp } from 'lucide-react';

export default function RevenueChart() {
  // Mock data for the last 12 months
  const monthlyData = [
    { month: 'Jan', revenue: 145000, label: 'January 2024' },
    { month: 'Feb', revenue: 152000, label: 'February 2024' },
    { month: 'Mar', revenue: 148000, label: 'March 2024' },
    { month: 'Apr', revenue: 165000, label: 'April 2024' },
    { month: 'May', revenue: 172000, label: 'May 2024' },
    { month: 'Jun', revenue: 168000, label: 'June 2024' },
    { month: 'Jul', revenue: 185000, label: 'July 2024' },
    { month: 'Aug', revenue: 192000, label: 'August 2024' },
    { month: 'Sep', revenue: 188000, label: 'September 2024' },
    { month: 'Oct', revenue: 205000, label: 'October 2024' },
    { month: 'Nov', revenue: 198000, label: 'November 2024' },
    { month: 'Dec', revenue: 215000, label: 'December 2024' }
  ];

  const maxRevenue = Math.max(...monthlyData.map(d => d.revenue));
  const minRevenue = Math.min(...monthlyData.map(d => d.revenue));

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <div className="p-2 bg-blue-100 rounded-lg mr-3">
            <TrendingUp className="w-5 h-5 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            <strong>Monthly Recurring Revenue (MRR)</strong>
          </h3>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">${monthlyData[monthlyData.length - 1].revenue.toLocaleString()}</p>
          <p className="text-sm text-green-600"><strong>+12.5% from last month</strong></p>
        </div>
      </div>

      {/* Chart Container */}
      <div className="relative h-64 bg-gradient-to-t from-blue-50 to-transparent rounded-lg p-4">
        <svg className="w-full h-full" viewBox="0 0 800 200">
          {/* Grid Lines */}
          {[0, 1, 2, 3, 4].map((i) => (
            <line
              key={i}
              x1="0"
              y1={i * 40}
              x2="800"
              y2={i * 40}
              stroke="#e5e7eb"
              strokeWidth="1"
              strokeDasharray="2,2"
            />
          ))}

          {/* Revenue Line */}
          <path
            d={`M ${monthlyData.map((d, i) => 
              `${(i * 800) / (monthlyData.length - 1)},${200 - ((d.revenue - minRevenue) / (maxRevenue - minRevenue)) * 160}`
            ).join(' L ')}`}
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="3"
            className="drop-shadow-sm"
          />

          {/* Data Points */}
          {monthlyData.map((d, i) => (
            <g key={i}>
              <circle
                cx={(i * 800) / (monthlyData.length - 1)}
                cy={200 - ((d.revenue - minRevenue) / (maxRevenue - minRevenue)) * 160}
                r="6"
                fill="#3b82f6"
                stroke="white"
                strokeWidth="2"
                className="hover:r-8 cursor-pointer transition-all duration-200"
              >
                <title>{`${d.label}: $${d.revenue.toLocaleString()}`}</title>
              </circle>
            </g>
          ))}

          {/* Gradient Definition */}
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="50%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
        </svg>

        {/* X-axis Labels */}
        <div className="flex justify-between mt-2 text-xs text-gray-500">
          {monthlyData.map((d, i) => (
            <span key={i} className="font-medium">{d.month}</span>
          ))}
        </div>
      </div>

      {/* Revenue Metrics */}
      <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t border-gray-200">
        <div className="text-center">
          <p className="text-lg font-bold text-gray-900">${Math.round(monthlyData.reduce((sum, d) => sum + d.revenue, 0) / monthlyData.length).toLocaleString()}</p>
          <p className="text-sm text-gray-600"><strong>Average MRR</strong></p>
        </div>
        <div className="text-center">
          <p className="text-lg font-bold text-green-600">${maxRevenue.toLocaleString()}</p>
          <p className="text-sm text-gray-600"><strong>Peak Month</strong></p>
        </div>
        <div className="text-center">
          <p className="text-lg font-bold text-blue-600">+18.2%</p>
          <p className="text-sm text-gray-600"><strong>YoY Growth</strong></p>
        </div>
      </div>
    </div>
  );
}