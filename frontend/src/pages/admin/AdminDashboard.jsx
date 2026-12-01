import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FiUsers, FiPackage, FiShoppingCart, FiDollarSign, FiPlus, FiEye } from 'react-icons/fi';
import api from '../../api/axios';
import useAuthStore from '../../store/authStore';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const { isAdmin, user } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAdmin()) { navigate('/'); return; }
    const fetchStats = async () => {
      try {
        const res = await api.get('/admin/stats');
        setStats(res.data.stats);
      } catch {}
      finally { setLoading(false); }
    };
    fetchStats();
  }, []);

  if (loading) return <div className="text-center py-20 text-gold">Loading dashboard...</div>;

  const statCards = [
    { label: 'Total Users', value: stats?.totalUsers || 0, icon: FiUsers, color: 'bg-blue-50 text-blue-600' },
    { label: 'Total Products', value: stats?.totalProducts || 0, icon: FiPackage, color: 'bg-green-50 text-green-600' },
    { label: 'Total Orders', value: stats?.totalOrders || 0, icon: FiShoppingCart, color: 'bg-yellow-50 text-yellow-600' },
    { label: 'Revenue', value: `₹${(stats?.totalRevenue || 0).toLocaleString('en-IN')}`, icon: FiDollarSign, color: 'bg-purple-50 text-purple-600' },
  ];

  return (
    <>
      <Helmet><title>Admin Dashboard — Rajeshahi</title></Helmet>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-maroon">Admin Dashboard</h1>
            <p className="text-gray-500 text-sm">Welcome back, {user?.name}</p>
          </div>
          <Link to="/admin/products/new" className="btn-primary flex items-center gap-2">
            <FiPlus size={16} /> Add Product
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {statCards.map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="bg-white border border-gray-100 p-5 hover:shadow-md transition-shadow">
              <div className={`w-12 h-12 ${color} rounded-full flex items-center justify-center mb-3`}>
                <Icon size={22} />
              </div>
              <p className="text-2xl font-bold text-maroon">{value}</p>
              <p className="text-xs text-gray-500 tracking-wider uppercase">{label}</p>
            </div>
          ))}
        </div>

        {/* Quick Links */}
        <div className="grid md:grid-cols-3 gap-5 mb-10">
          {[
            { label: 'Manage Products', path: '/admin/products', icon: FiPackage, desc: 'Add, edit, delete products' },
            { label: 'Manage Orders', path: '/admin/orders', icon: FiShoppingCart, desc: 'View and update order status' },
            { label: 'Manage Users', path: '/admin/users', icon: FiUsers, desc: 'View and manage users' },
          ].map(({ label, path, icon: Icon, desc }) => (
            <Link key={path} to={path} className="bg-white border border-gray-100 p-6 hover:border-gold/40 transition-colors hover:shadow-md group">
              <Icon className="text-gold mb-3" size={28} />
              <h3 className="font-bold text-maroon mb-1">{label}</h3>
              <p className="text-xs text-gray-500">{desc}</p>
            </Link>
          ))}
        </div>

        {/* Recent Orders */}
        {stats?.recentOrders?.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-maroon">Recent Orders</h2>
              <Link to="/admin/orders" className="text-sm text-gold hover:text-maroon transition-colors flex items-center gap-1">
                <FiEye size={14} /> View All
              </Link>
            </div>
            <div className="bg-white border border-gray-100 overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-cream">
                  <tr>
                    {['Order ID', 'Customer', 'Amount', 'Status', 'Date'].map((h) => (
                      <th key={h} className="text-left px-4 py-3 text-xs font-bold text-maroon tracking-widest uppercase">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {stats.recentOrders.map((order) => (
                    <tr key={order._id} className="border-t border-gray-50 hover:bg-cream/50">
                      <td className="px-4 py-3 text-xs font-mono text-gray-500">#{order._id.slice(-8).toUpperCase()}</td>
                      <td className="px-4 py-3 text-maroon">{order.user?.name}</td>
                      <td className="px-4 py-3 font-semibold text-maroon">₹{order.totalPrice.toLocaleString('en-IN')}</td>
                      <td className="px-4 py-3">
                        <span className="text-xs bg-gold/20 text-maroon px-2 py-0.5 rounded-full font-semibold">{order.orderStatus}</span>
                      </td>
                      <td className="px-4 py-3 text-gray-400 text-xs">{new Date(order.createdAt).toLocaleDateString('en-IN')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
