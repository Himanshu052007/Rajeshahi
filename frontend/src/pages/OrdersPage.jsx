import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FiPackage } from 'react-icons/fi';
import api from '../api/axios';

const statusColors = {
  Processing: 'bg-yellow-100 text-yellow-800',
  Confirmed: 'bg-blue-100 text-blue-800',
  Shipped: 'bg-purple-100 text-purple-800',
  'Out for Delivery': 'bg-orange-100 text-orange-800',
  Delivered: 'bg-green-100 text-green-800',
  Cancelled: 'bg-red-100 text-red-800',
};

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await api.get('/orders/my');
        setOrders(res.data.orders);
      } catch {}
      finally { setLoading(false); }
    };
    fetchOrders();
  }, []);

  if (loading) return <div className="text-center py-20 text-gold">Loading your orders...</div>;

  return (
    <>
      <Helmet><title>My Orders — Rajeshahi</title></Helmet>

      <div className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold text-maroon mb-8">My Orders</h1>

        {orders.length === 0 ? (
          <div className="text-center py-20">
            <FiPackage size={60} className="text-gold mx-auto mb-4" />
            <p className="text-gray-500 mb-6">You haven't placed any orders yet</p>
            <Link to="/shop" className="btn-primary">Start Shopping</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <Link
                key={order._id}
                to={`/orders/${order._id}`}
                className="block bg-white border border-gray-100 p-5 hover:border-gold/40 transition-colors"
              >
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Order ID: {order._id.slice(-8).toUpperCase()}</p>
                    <p className="text-sm font-semibold text-maroon">{order.orderItems.length} item(s)</p>
                    <p className="text-xs text-gray-400">{new Date(order.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                  </div>
                  <div className="text-right">
                    <span className={`text-xs px-3 py-1 rounded-full font-semibold ${statusColors[order.orderStatus]}`}>
                      {order.orderStatus}
                    </span>
                    <p className="text-maroon font-bold mt-2">₹{order.totalPrice.toLocaleString('en-IN')}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
