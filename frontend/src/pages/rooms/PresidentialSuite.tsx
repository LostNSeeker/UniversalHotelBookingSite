import { useState } from 'react';
import { Link } from 'react-router-dom';

const PresidentialSuite = () => {
  const [bookingData, setBookingData] = useState({
    checkIn: '',
    checkOut: '',
    guests: '2',
    specialRequests: ''
  });

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Presidential Suite Booking:', bookingData);
  };

  const amenities = [
    "Private terrace with panoramic city views",
    "Grand piano and entertainment room",
    "24/7 dedicated butler service",
    "Private dining room for 12 guests",
    "Master bedroom with king-size canopy bed",
    "Marble bathroom with gold fixtures",
    "Walk-in closet and dressing room",
    "Private study with fireplace",
    "Kitchen with personal chef available",
    "Private elevator access",
    "Champagne service upon arrival",
    "Complimentary airport transfers"
  ];

  const features = [
    "Floor-to-ceiling windows",
    "Hand-carved furniture",
    "Original artwork",
    "Crystal chandeliers",
    "Silk drapery and linens",
    "Bespoke toiletries"
  ];

  const images = [
    "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
  ];

  return (
    <div className="pt-20 min-h-screen bg-black">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="mb-8">
          <nav className="flex" aria-label="Breadcrumb">
            <ol className="inline-flex items-center space-x-1 md:space-x-3">
              <li className="inline-flex items-center">
                <Link to="/" className="text-gray-400 hover:text-gold-300">Home</Link>
              </li>
              <li>
                <div className="flex items-center">
                  <span className="text-gray-400 mx-2">/</span>
                  <Link to="/hotels" className="text-gray-400 hover:text-gold-300">Rooms</Link>
                </div>
              </li>
              <li aria-current="page">
                <div className="flex items-center">
                  <span className="text-gray-400 mx-2">/</span>
                  <span className="text-gold-400">Presidential Suite</span>
                </div>
              </li>
            </ol>
          </nav>
        </div>

        {/* Hero Section */}
        <div className="relative mb-12">
          <img
            src={images[0]}
            alt="Presidential Suite"
            className="w-full h-96 object-cover rounded-lg"
          />
          <div className="absolute inset-0 bg-black/40 rounded-lg"></div>
          <div className="absolute bottom-6 left-6 text-white">
            <h1 className="text-5xl font-bold mb-2">Presidential Suite</h1>
            <p className="text-2xl text-gold-300">The Crown Jewel of Luxury</p>
          </div>
          <div className="absolute top-6 right-6">
            <div className="bg-black/70 text-white px-6 py-3 rounded-lg">
              <div className="text-3xl font-bold text-gold-400">$2,500</div>
              <div className="text-sm">per night</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div className="card border border-gold-500/20">
              <h2 className="text-3xl font-bold text-gold-400 mb-6">About the Presidential Suite</h2>
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                Our most prestigious accommodation, the Presidential Suite is the epitome of royal luxury. 
                Spanning over 3,000 square feet, this magnificent suite offers unparalleled opulence and privacy. 
                Every detail has been carefully curated to provide the ultimate luxury experience.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                From the moment you step into this extraordinary suite, you'll be enveloped in a world of 
                sophistication and elegance. The Presidential Suite features panoramic city views, 
                hand-carved furniture, and the finest materials throughout.
              </p>
            </div>

            {/* Room Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="card text-center border border-gold-500/20">
                <div className="text-4xl mb-3">📏</div>
                <h3 className="text-xl font-bold text-gold-400 mb-2">Size</h3>
                <p className="text-gray-300 text-lg">3,000 sq ft</p>
              </div>
              <div className="card text-center border border-gold-500/20">
                <div className="text-4xl mb-3">👥</div>
                <h3 className="text-xl font-bold text-gold-400 mb-2">Capacity</h3>
                <p className="text-gray-300 text-lg">Up to 6 guests</p>
              </div>
              <div className="card text-center border border-gold-500/20">
                <div className="text-4xl mb-3">⭐</div>
                <h3 className="text-xl font-bold text-gold-400 mb-2">Rating</h3>
                <p className="text-gray-300 text-lg">5.0/5.0</p>
              </div>
            </div>

            {/* Amenities */}
            <div className="card border border-gold-500/20">
              <h2 className="text-3xl font-bold text-gold-400 mb-6">Luxury Amenities</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <span className="text-gold-400 text-xl">✨</span>
                    <span className="text-gray-300">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Features */}
            <div className="card border border-gold-500/20">
              <h2 className="text-3xl font-bold text-gold-400 mb-6">Room Features</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <span className="text-gold-400 text-xl">💎</span>
                    <span className="text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Gallery */}
            <div className="card border border-gold-500/20">
              <h2 className="text-3xl font-bold text-gold-400 mb-6">Gallery</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {images.map((image, index) => (
                  <div key={index} className="relative overflow-hidden rounded-lg">
                    <img
                      src={image}
                      alt={`Presidential Suite ${index + 1}`}
                      className="w-full h-32 object-cover hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="card border border-gold-500/20 sticky top-24">
              <h2 className="text-2xl font-bold text-gold-400 mb-6">Reserve Your Stay</h2>
              <form onSubmit={handleBooking} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Check-in Date</label>
                  <input
                    type="date"
                    className="input-field w-full"
                    value={bookingData.checkIn}
                    onChange={(e) => setBookingData({...bookingData, checkIn: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Check-out Date</label>
                  <input
                    type="date"
                    className="input-field w-full"
                    value={bookingData.checkOut}
                    onChange={(e) => setBookingData({...bookingData, checkOut: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Number of Guests</label>
                  <select
                    className="input-field w-full"
                    value={bookingData.guests}
                    onChange={(e) => setBookingData({...bookingData, guests: e.target.value})}
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5">5 Guests</option>
                    <option value="6">6 Guests</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Special Requests</label>
                  <textarea
                    className="input-field w-full h-24 resize-none"
                    value={bookingData.specialRequests}
                    onChange={(e) => setBookingData({...bookingData, specialRequests: e.target.value})}
                    placeholder="Any special requests or preferences..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-gold-500 to-yellow-500 hover:from-gold-600 hover:to-yellow-600 text-black font-bold py-4 px-6 rounded-lg transition-all duration-300 transform hover:scale-105"
                >
                  Reserve Presidential Suite - $2,500/night
                </button>
              </form>

              <div className="mt-6 pt-6 border-t border-gold-500/20">
                <h3 className="text-lg font-semibold text-gold-400 mb-3">What's Included</h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li className="flex items-center">
                    <span className="text-gold-400 mr-2">✓</span>
                    Champagne service upon arrival
                  </li>
                  <li className="flex items-center">
                    <span className="text-gold-400 mr-2">✓</span>
                    24/7 dedicated butler service
                  </li>
                  <li className="flex items-center">
                    <span className="text-gold-400 mr-2">✓</span>
                    Complimentary airport transfers
                  </li>
                  <li className="flex items-center">
                    <span className="text-gold-400 mr-2">✓</span>
                    Access to all hotel facilities
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PresidentialSuite;
