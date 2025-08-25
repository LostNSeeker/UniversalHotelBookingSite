import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { apiService, type Room } from '../services/api';

const Hotels = () => {
  const [selectedRoom, setSelectedRoom] = useState<string>('presidential');
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      setLoading(true);
      const roomsData = await apiService.getRooms();
      setRooms(roomsData);
    } catch (err) {
      setError('Failed to load rooms. Please try again later.');
      console.error('Error fetching rooms:', err);
    } finally {
      setLoading(false);
    }
  };

  const selectedRoomData = rooms.find(room => room.type === selectedRoom);

  if (loading) {
    return (
      <div className="pt-20 min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold-500 mx-auto mb-4"></div>
          <p className="text-gold-400">Loading rooms...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pt-20 min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 mb-4">{error}</p>
          <button 
            onClick={fetchRooms}
            className="btn-primary"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const roomTypes = [
    { id: 'presidential', name: 'Presidential Suite' },
    { id: 'royal', name: 'Royal Suite' },
    { id: 'luxury', name: 'Luxury Suite' },
    { id: 'deluxe', name: 'Deluxe Room' }
  ];

  const parseJsonField = (field: string | undefined) => {
    if (!field) return [];
    try {
      return JSON.parse(field);
    } catch {
      return field.split(',').map(item => item.trim());
    }
  };

  return (
    <div className="pt-20 min-h-screen bg-black">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gold-400 mb-4">Rooms & Suites</h1>
          <p className="text-xl text-gray-300">Experience unparalleled luxury in our magnificent accommodations</p>
        </div>

        {/* Room Selection Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {roomTypes.map((roomType) => (
            <button
              key={roomType.id}
              onClick={() => setSelectedRoom(roomType.id)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                selectedRoom === roomType.id
                  ? 'bg-gradient-to-r from-gold-500 to-yellow-500 text-black'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-gold-300'
              }`}
            >
              {roomType.name}
            </button>
          ))}
        </div>

        {/* Selected Room Details */}
        {selectedRoomData && (
          <div className="space-y-12">
            {/* Hero Section */}
            <div className="relative">
              <img
                src={selectedRoomData.image_url || 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'}
                alt={selectedRoomData.name}
                className="w-full h-96 object-cover rounded-lg"
              />
              <div className="absolute inset-0 bg-black/40 rounded-lg"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h2 className="text-4xl font-bold mb-2">{selectedRoomData.name}</h2>
                <p className="text-xl text-gold-300">{selectedRoomData.description}</p>
              </div>
              <div className="absolute top-6 right-6">
                <div className="bg-black/70 text-white px-4 py-2 rounded-lg">
                  <div className="text-2xl font-bold text-gold-400">
                    ${selectedRoomData.price_per_night}
                  </div>
                  <div className="text-sm">per night</div>
                </div>
              </div>
            </div>

            {/* Room Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="card text-center border border-gold-500/20">
                <div className="text-3xl mb-2">📏</div>
                <h3 className="text-lg font-semibold text-gold-400 mb-1">Size</h3>
                <p className="text-gray-300">{selectedRoomData.size}</p>
              </div>
              <div className="card text-center border border-gold-500/20">
                <div className="text-3xl mb-2">👥</div>
                <h3 className="text-lg font-semibold text-gold-400 mb-1">Capacity</h3>
                <p className="text-gray-300">Up to {selectedRoomData.capacity} guests</p>
              </div>
              <div className="card text-center border border-gold-500/20">
                <div className="text-3xl mb-2">⭐</div>
                <h3 className="text-lg font-semibold text-gold-400 mb-1">Rating</h3>
                <p className="text-gray-300">5.0/5.0</p>
              </div>
            </div>

            {/* Description */}
            <div className="card border border-gold-500/20">
              <h3 className="text-2xl font-bold text-gold-400 mb-4">About This Room</h3>
              <p className="text-lg text-gray-300 leading-relaxed">{selectedRoomData.description}</p>
            </div>

            {/* Amenities */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="card border border-gold-500/20">
                <h3 className="text-2xl font-bold text-gold-400 mb-6">Luxury Amenities</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {parseJsonField(selectedRoomData.amenities).map((amenity: string, index: number) => (
                    <div key={index} className="flex items-center space-x-3">
                      <span className="text-gold-400 text-xl">✨</span>
                      <span className="text-gray-300">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card border border-gold-500/20">
                <h3 className="text-2xl font-bold text-gold-400 mb-6">Room Features</h3>
                <div className="space-y-4">
                  {parseJsonField(selectedRoomData.features).map((feature: string, index: number) => (
                    <div key={index} className="flex items-center space-x-3">
                      <span className="text-gold-400 text-xl">💎</span>
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Booking Section */}
            <div className="card text-center border border-gold-500/20">
              <h3 className="text-3xl font-bold text-gold-400 mb-4">Ready to Experience Royal Luxury?</h3>
              <p className="text-lg text-gray-300 mb-6">
                Book your stay in the {selectedRoomData.name} and experience unparalleled luxury
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  to={`/rooms/${selectedRoomData.type}`}
                  className="bg-gradient-to-r from-gold-500 to-yellow-500 hover:from-gold-600 hover:to-yellow-600 text-black font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
                >
                  View Full Details
                </Link>
                <button className="btn-secondary">
                  View Virtual Tour
                </button>
              </div>
            </div>
          </div>
        )}

        {/* All Rooms Overview */}
        <div className="mt-20">
          <h2 className="text-4xl font-bold text-gold-400 text-center mb-12">All Accommodations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {rooms.map((room) => (
              <div key={room.id} className="card group hover:transform hover:scale-105 transition-all duration-300 border border-gold-500/20">
                <div className="relative overflow-hidden rounded-lg mb-4">
                  <img
                    src={room.image_url || 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'}
                    alt={room.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-black/70 text-white px-2 py-1 rounded text-sm">
                    ${room.price_per_night}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gold-400 mb-2">{room.name}</h3>
                <p className="text-gray-400 mb-3">{room.description?.substring(0, 100)}...</p>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Size:</span>
                    <span className="text-gray-300">{room.size}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Guests:</span>
                    <span className="text-gray-300">Up to {room.capacity}</span>
                  </div>
                </div>
                <Link 
                  to={`/rooms/${room.type}`}
                  className="w-full btn-primary block text-center"
                >
                  View Details
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hotels;
