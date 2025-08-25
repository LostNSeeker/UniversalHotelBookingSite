import { useState, useEffect } from 'react';
import { adminApiService, type Booking } from '../services/api';

const Bookings = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const bookingsData = await adminApiService.getBookings();
      setBookings(bookingsData);
    } catch (err) {
      setError('Failed to load bookings');
      console.error('Error fetching bookings:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (bookingId: number, newStatus: string) => {
    try {
      await adminApiService.updateBookingStatus(bookingId, newStatus);
      fetchBookings();
    } catch (err) {
      setError('Failed to update booking status');
      console.error('Error updating booking status:', err);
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
        <h1 className="text-3xl font-bold text-white">Bookings Management</h1>
        <p className="text-gray-400">Manage all hotel bookings and reservations</p>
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
                <th className="text-left py-3 px-4 text-gray-400">Booking ID</th>
                <th className="text-left py-3 px-4 text-gray-400">Guest</th>
                <th className="text-left py-3 px-4 text-gray-400">Room</th>
                <th className="text-left py-3 px-4 text-gray-400">Check-in</th>
                <th className="text-left py-3 px-4 text-gray-400">Check-out</th>
                <th className="text-left py-3 px-4 text-gray-400">Guests</th>
                <th className="text-left py-3 px-4 text-gray-400">Total</th>
                <th className="text-left py-3 px-4 text-gray-400">Status</th>
                <th className="text-left py-3 px-4 text-gray-400">Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.id} className="border-b border-gray-700">
                  <td className="py-3 px-4 text-white">#{booking.id}</td>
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
                        : booking.status === 'cancelled'
                        ? 'bg-red-900/50 text-red-300'
                        : 'bg-yellow-900/50 text-yellow-300'
                    }`}>
                      {booking.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <select
                      value={booking.status}
                      onChange={(e) => handleStatusUpdate(booking.id, e.target.value)}
                      className="bg-gray-700 border border-gray-600 rounded px-2 py-1 text-sm"
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="cancelled">Cancelled</option>
                      <option value="completed">Completed</option>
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

export default Bookings;
