import { useState, useEffect } from 'react';
import { adminApiService, type Booking } from '../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    total_users: 0,
    total_bookings: 0,
    total_rooms: 4,
    total_revenue: 0,
    recent_bookings: [] as Booking[]
  });
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Fetch all data from admin endpoints
      const [users, bookings, rooms, orders, experiences] = await Promise.all([
        adminApiService.getUsers(),
        adminApiService.getBookings(),
        adminApiService.getRooms(),
        adminApiService.getOrders(),
        adminApiService.getExperiences()
      ]);

      // Calculate total revenue from bookings
      const totalRevenue = bookings.reduce((sum, booking) => sum + booking.total_price, 0);

      // Get recent bookings (last 5)
      const recentBookings = bookings
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        .slice(0, 5);

      setStats({
        total_users: users.length,
        total_bookings: bookings.length,
        total_rooms: rooms.length,
        total_revenue: totalRevenue,
        recent_bookings: recentBookings
      });
      setUsers(users);
      setOrders(orders);
      setExperiences(experiences);
    } catch (err) {
      setError('Failed to load dashboard data');
      console.error('Error fetching dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center">
        <p className="text-red-400 mb-4">{error}</p>
        <button onClick={fetchDashboardData} className="btn-primary">
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Dashboard</h1>
        <p className="text-gray-400">Welcome to the Royal Palace Hotel Admin Panel</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card border border-blue-500/20">
          <div className="flex items-center">
            <div className="p-3 bg-blue-500/20 rounded-lg">
              <span className="text-2xl">👥</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-400">Total Users</p>
              <p className="text-2xl font-bold text-white">{stats.total_users}</p>
            </div>
          </div>
        </div>

        <div className="card border border-green-500/20">
          <div className="flex items-center">
            <div className="p-3 bg-green-500/20 rounded-lg">
              <span className="text-2xl">📅</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-400">Total Bookings</p>
              <p className="text-2xl font-bold text-white">{stats.total_bookings}</p>
            </div>
          </div>
        </div>

        <div className="card border border-purple-500/20">
          <div className="flex items-center">
            <div className="p-3 bg-purple-500/20 rounded-lg">
              <span className="text-2xl">🏨</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-400">Total Rooms</p>
              <p className="text-2xl font-bold text-white">{stats.total_rooms}</p>
            </div>
          </div>
        </div>

        <div className="card border border-yellow-500/20">
          <div className="flex items-center">
            <div className="p-3 bg-yellow-500/20 rounded-lg">
              <span className="text-2xl">💰</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-400">Total Revenue</p>
              <p className="text-2xl font-bold text-white">${stats.total_revenue.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Bookings */}
      <div className="card">
        <h2 className="text-xl font-bold text-white mb-4">Recent Bookings</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-3 px-4 text-gray-400">Guest</th>
                <th className="text-left py-3 px-4 text-gray-400">Room</th>
                <th className="text-left py-3 px-4 text-gray-400">Check-in</th>
                <th className="text-left py-3 px-4 text-gray-400">Check-out</th>
                <th className="text-left py-3 px-4 text-gray-400">Guests</th>
                <th className="text-left py-3 px-4 text-gray-400">Total</th>
                <th className="text-left py-3 px-4 text-gray-400">Status</th>
              </tr>
            </thead>
            <tbody>
              {stats.recent_bookings.map((booking) => (
                <tr key={booking.id} className="border-b border-gray-700">
                  <td className="py-3 px-4">
                    <div>
                      <p className="text-white font-medium">{booking.user?.full_name}</p>
                      <p className="text-sm text-gray-400">{booking.user?.email}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-white">{booking.room?.name}</td>
                  <td className="py-3 px-4 text-gray-300">
                    {new Date(booking.check_in_date).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4 text-gray-300">
                    {new Date(booking.check_out_date).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4 text-gray-300">{booking.guests}</td>
                  <td className="py-3 px-4 text-white font-medium">${booking.total_price}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      booking.status === 'confirmed' 
                        ? 'bg-green-900/50 text-green-300' 
                        : 'bg-yellow-900/50 text-yellow-300'
                    }`}>
                      {booking.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card border border-blue-500/20">
          <h3 className="text-lg font-semibold text-white mb-3">Quick Actions</h3>
          <div className="space-y-2">
            <button className="w-full btn-primary">Add New Room</button>
            <button className="w-full btn-secondary">Create Booking</button>
            <button className="w-full btn-secondary">View Reports</button>
          </div>
        </div>

        <div className="card border border-green-500/20">
          <h3 className="text-lg font-semibold text-white mb-3">System Status</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Backend API</span>
              <span className="text-green-400">● Online</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Database</span>
              <span className="text-green-400">● Connected</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Last Backup</span>
              <span className="text-gray-400">2 hours ago</span>
            </div>
          </div>
        </div>

        <div className="card border border-purple-500/20">
          <h3 className="text-lg font-semibold text-white mb-3">Today's Summary</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Total Orders</span>
              <span className="text-white font-medium">{orders?.length || 0}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Total Experiences</span>
              <span className="text-white font-medium">{experiences?.length || 0}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Active Users</span>
              <span className="text-white font-medium">{users?.filter(u => u.is_active).length || 0}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
