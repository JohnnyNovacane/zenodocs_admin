import React, { useState } from 'react';
import { PieChart } from 'lucide-react';

export default function PlanDistribution() {
  const [hoveredPlan, setHoveredPlan] = useState<string | null>(null);

  const planData = [
    { name: 'Enterprise', revenue: 150000, percentage: 62.5, color: '#10b981', customers: 12 },
    { name: 'Professional', revenue: 60000, percentage: 25.0, color: '#3b82f6', customers: 24 },
    { name: 'Standard', revenue: 30000, percentage: 12.5, color: '#8b5cf6', customers: 60 }
  ];

  const totalRevenue = planData.reduce((sum, plan) => sum + plan.revenue, 0);
  const totalCustomers = planData.reduce((sum, plan) => sum + plan.customers, 0);

  // Calculate angles for pie chart
  let currentAngle = 0;
  const segments = planData.map(plan => {
    const startAngle = currentAngle;
    const endAngle = currentAngle + (plan.percentage / 100) * 360;
    currentAngle = endAngle;
    
    const startAngleRad = (startAngle * Math.PI) / 180;
    const endAngleRad = (endAngle * Math.PI) / 180;
    
    const largeArcFlag = plan.percentage > 50 ? 1 : 0;
    
    const x1 = 100 + 80 * Math.cos(startAngleRad);
    const y1 = 100 + 80 * Math.sin(startAngleRad);
    const x2 = 100 + 80 * Math.cos(endAngleRad);
    const y2 = 100 + 80 * Math.sin(endAngleRad);
    
    return {
      ...plan,
      path: `M 100 100 L ${x1} ${y1} A 80 80 0 ${largeArcFlag} 1 ${x2} ${y2} Z`,
      startAngle,
      endAngle
    };
  });

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center mb-6">
        <div className="p-2 bg-purple-100 rounded-lg mr-3">
          <PieChart className="w-5 h-5 text-purple-600" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          <strong>Plan Distribution</strong>
        </h3>
      </div>

      <div className="flex flex-col lg:flex-row items-center gap-6">
        {/* Pie Chart */}
        <div className="relative">
          <svg width="200" height="200" className="transform -rotate-90">
            {segments.map((segment, index) => (
              <path
                key={segment.name}
                d={segment.path}
                fill={segment.color}
                stroke="white"
                strokeWidth="2"
                className={`cursor-pointer transition-all duration-200 ${
                  hoveredPlan === segment.name ? 'opacity-80 transform scale-105' : 'hover:opacity-80'
                }`}
                onMouseEnter={() => setHoveredPlan(segment.name)}
                onMouseLeave={() => setHoveredPlan(null)}
              />
            ))}
          </svg>
          
          {/* Center Text */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <p className="text-lg font-bold text-gray-900">${totalRevenue.toLocaleString()}</p>
              <p className="text-xs text-gray-600"><strong>Total MRR</strong></p>
            </div>
          </div>
        </div>

        {/* Legend and Details */}
        <div className="flex-1 space-y-4">
          {planData.map((plan) => (
            <div
              key={plan.name}
              className={`p-4 rounded-lg border transition-all duration-200 cursor-pointer ${
                hoveredPlan === plan.name 
                  ? 'border-gray-300 bg-gray-50 shadow-md transform scale-105' 
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
              onMouseEnter={() => setHoveredPlan(plan.name)}
              onMouseLeave={() => setHoveredPlan(null)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: plan.color }}
                  />
                  <div>
                    <p className="font-semibold text-gray-900">
                      <strong>{plan.name}</strong>
                    </p>
                    <p className="text-sm text-gray-600">
                      <strong>{plan.customers} customers</strong>
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900">{plan.percentage}%</p>
                  <p className="text-sm text-gray-600">${plan.revenue.toLocaleString()}</p>
                </div>
              </div>
              
              {/* Progress Bar */}
              <div className="mt-3">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="h-2 rounded-full transition-all duration-500"
                    style={{ 
                      width: `${plan.percentage}%`,
                      backgroundColor: plan.color
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 gap-4 mt-6 pt-4 border-t border-gray-200">
        <div className="text-center">
          <p className="text-lg font-bold text-gray-900">{totalCustomers}</p>
          <p className="text-sm text-gray-600"><strong>Total Customers</strong></p>
        </div>
        <div className="text-center">
          <p className="text-lg font-bold text-gray-900">${Math.round(totalRevenue / totalCustomers).toLocaleString()}</p>
          <p className="text-sm text-gray-600"><strong>Avg Revenue per Customer</strong></p>
        </div>
      </div>
    </div>
  );
}