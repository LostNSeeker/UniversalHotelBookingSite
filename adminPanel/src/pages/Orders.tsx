import { useState, useEffect } from 'react';
import { adminApiService, type Order } from '../services/api';

const Orders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const ordersData = await adminApiService.getOrders();
      setOrders(ordersData);
    } catch (err) {
      setError('Failed to load orders');
      console.error('Error fetching orders:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (orderId: number, newStatus: string) => {
    try {
      await adminApiService.updateOrderStatus(orderId, newStatus);
      fetchOrders();
    } catch (err) {
      setError('Failed to update order status');
      console.error('Error updating order status:', err);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Orders Management</h1>
        <p className="text-gray-400">Manage breakfast and room service orders</p>
      </div>

      {error && (
        <div className="bg-red-900/50 border border-red-500 text-red-200 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-3 px-4 text-gray-400">Order ID</th>
                <th className="text-left py-3 px-4 text-gray-400">Guest</th>
                <th className="text-left py-3 px-4 text-gray-400">Item</th>
                <th className="text-left py-3 px-4 text-gray-400">Quantity</th>
                <th className="text-left py-3 px-4 text-gray-400">Delivery Date</th>
                <th className="text-left py-3 px-4 text-gray-400">Delivery Time</th>
                <th className="text-left py-3 px-4 text-gray-400">Status</th>
                <th className="text-left py-3 px-4 text-gray-400">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-gray-700">
                  <td className="py-3 px-4 text-white">#{order.id}</td>
                  <td className="py-3 px-4">
                    <div>
                      <p className="text-white font-medium">{order.user?.full_name}</p>
                      <p className="text-sm text-gray-400">{order.user?.email}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-white">{order.item_name}</td>
                  <td className="py-3 px-4 text-gray-300">{order.quantity}</td>
                  <td className="py-3 px-4 text-gray-300">
                    {new Date(order.delivery_date).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4 text-gray-300">{order.delivery_time || 'N/A'}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      order.status === 'delivered' 
                        ? 'bg-green-900/50 text-green-300'
                        : order.status === 'cancelled'
                        ? 'bg-red-900/50 text-red-300'
                        : 'bg-yellow-900/50 text-yellow-300'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusUpdate(order.id, e.target.value)}
                      className="bg-gray-700 border border-gray-600 rounded px-2 py-1 text-sm"
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="preparing">Preparing</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Orders;
