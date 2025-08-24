// components/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import { Package, TrendingUp, Tag, Package2, Users } from 'lucide-react';
import StatsCard from './StatsCard';
import { getAllProducts, getProductStats } from '../firebase/productService';
import { getUserStats } from '../firebase/userService';

const Dashboard = ({ onAddProduct, onViewAnalytics }) => {
  const [products, setProducts] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [productsData, statsData, userStatsData] = await Promise.all([
        getAllProducts(),
        getProductStats(),
        getUserStats()
      ]);
      
      setProducts(Array.isArray(productsData) ? productsData : []);
      setStats({
        ...(statsData || {}),
        ...(userStatsData || {})
      });
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  // Calculate trend values based on previous data
  // In a real app, you would store historical data and calculate actual trends
  const calculateTrend = (current, category) => {
    // For demo purposes, we'll use some simple logic
    const isPositive = Math.random() > 0.3; // 70% chance of positive trend
    const trendPercent = Math.floor(Math.random() * 15) + 1; // 1-15% change
    
    return {
      direction: isPositive ? 'up' : 'down',
      value: `${isPositive ? '+' : '-'}${trendPercent}%`
    };
  };
  
  const statsCards = [
    { 
      title: 'Total Products', 
      value: stats.total || 0, 
      icon: Package, 
      color: 'bg-blue-500',
      trend: calculateTrend(stats.total, 'total').direction,
      trendValue: calculateTrend(stats.total, 'total').value
    },
    { 
      title: 'Latest Products', 
      value: stats.latest || 0, 
      icon: TrendingUp, 
      color: 'bg-green-500',
      trend: calculateTrend(stats.latest, 'latest').direction,
      trendValue: calculateTrend(stats.latest, 'latest').value
    },
    { 
      title: 'Discounted Products', 
      value: stats.discounted || 0, 
      icon: Tag, 
      color: 'bg-red-500',
      trend: calculateTrend(stats.discounted, 'discounted').direction,
      trendValue: calculateTrend(stats.discounted, 'discounted').value
    },
    { 
      title: 'Total Users', 
      value: stats.totalUsers || 0, 
      icon: Users, 
      color: 'bg-indigo-500',
      trend: calculateTrend(stats.totalUsers, 'users').direction,
      trendValue: calculateTrend(stats.totalUsers, 'users').value
    },
    { 
      title: 'Total Stock', 
      value: stats.totalStock || 0, 
      icon: Package2, 
      color: 'bg-purple-500',
      trend: calculateTrend(stats.totalStock, 'stock').direction,
      trendValue: calculateTrend(stats.totalStock, 'stock').value
    }
  ];

  if (loading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-600">{error}</p>
          <button 
            onClick={fetchDashboardData}
            className="mt-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Dashboard Overview</h2>
        <p className="text-gray-600">Welcome to your boutique admin panel</p>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        {statsCards.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>
      
      {/* Recent Products and Users */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Products Table */}
        <div className="bg-white rounded-xl shadow-sm border">
          <div className="p-6 border-b">
            <h3 className="text-lg font-semibold text-gray-900">Recent Products</h3>
          </div>
          <div className="p-6">
            {!Array.isArray(products) || products.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No products found</p>
            ) : (
              <div className="space-y-4">
                {products.slice(0, 5).map((product) => (
                  <div key={product.id} className="flex items-center justify-between py-3 border-b last:border-b-0">
                    <div className="flex items-center space-x-4">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-12 h-12 rounded-lg object-cover"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/48x48?text=No+Image';
                        }}
                      />
                      <div>
                        <p className="font-medium text-gray-900">{product.name}</p>
                        <p className="text-sm text-gray-500 capitalize">{product.category}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">
                        ${product.discountedPrice || product.price}
                      </p>
                      <p className="text-sm text-gray-500">Stock: {product.stock}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        
        {/* Users Summary */}
        <div className="bg-white rounded-xl shadow-sm border">
          <div className="p-6 border-b">
            <h3 className="text-lg font-semibold text-gray-900">Users Summary</h3>
          </div>
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <Users className="h-6 w-6 text-indigo-500" />
                </div>
                <div>
                  <p className="text-gray-600">Total Registered Users</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalUsers || 0}</p>
                </div>
              </div>
              <div className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">
                Active
              </div>
            </div>
            
            <div className="space-y-2">
              <p className="text-gray-600 text-sm">User activity</p>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div className="bg-indigo-500 h-2.5 rounded-full" style={{ width: '70%' }}></div>
              </div>
              <p className="text-xs text-gray-500">70% of users are active in the last month</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm border">
          <div className="p-6 border-b">
            <h3 className="text-lg font-semibold text-gray-900">Quick Actions</h3>
          </div>
          <div className="p-6">
            <div className="space-y-3">
              <button 
                onClick={onAddProduct}
                className="w-full flex items-center space-x-3 p-4 bg-rose-50 hover:bg-rose-100 rounded-lg transition-colors text-left"
              >
                <Package className="h-5 w-5 text-rose-500" />
                <div>
                  <p className="font-medium text-gray-900">Add New Product</p>
                  <p className="text-sm text-gray-600">Create a new product listing</p>
                </div>
              </button>
              
              <button 
                onClick={() => window.alert(`Analytics Summary:\n- Total Products: ${stats.total || 0}\n- Latest Products: ${stats.latest || 0}\n- Discounted Products: ${stats.discounted || 0}\n- Total Users: ${stats.totalUsers || 0}\n- Total Stock: ${stats.totalStock || 0}`)}
                className="w-full flex items-center space-x-3 p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors text-left"
              >
                <TrendingUp className="h-5 w-5 text-blue-500" />
                <div>
                  <p className="font-medium text-gray-900">View Analytics</p>
                  <p className="text-sm text-gray-600">Check product performance</p>
                </div>
              </button>
              
              <button 
                onClick={() => {
                  const discountedProducts = products.filter(p => p.category === 'discounted');
                  if (discountedProducts.length > 0) {
                    window.alert(`You have ${discountedProducts.length} discounted products.\nManage them in the Discounted Products section.`);
                  } else {
                    window.alert('You don\'t have any discounted products yet.');
                  }
                }}
                className="w-full flex items-center space-x-3 p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors text-left"
              >
                <Tag className="h-5 w-5 text-green-500" />
                <div>
                  <p className="font-medium text-gray-900">Manage Discounts</p>
                  <p className="text-sm text-gray-600">Update product pricing</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;