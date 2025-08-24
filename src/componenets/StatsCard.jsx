// components/StatsCard.jsx
import React from 'react';

const StatsCard = ({ title, value, icon: Icon, color, trend, trendValue }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
          
          {/* Trend indicator */}
          {trend && trendValue && (
            <div className={`flex items-center mt-2 text-sm ${
              trend === 'up' ? 'text-green-600' : 
              trend === 'down' ? 'text-red-600' : 'text-gray-600'
            }`}>
              <span className="font-medium">{trendValue}</span>
              <span className="ml-1">vs last month</span>
            </div>
          )}
        </div>
        
        <div className={`p-3 rounded-full ${color} flex-shrink-0`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
    </div>
  );
};

export default StatsCard;