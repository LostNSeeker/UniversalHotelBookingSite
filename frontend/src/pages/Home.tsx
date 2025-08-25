import { useState } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [searchData, setSearchData] = useState({
    checkIn: '',
    checkOut: '',
    guests: '2',
    roomType: 'luxury-suite'
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Booking request:', searchData);
  };

  return (
    <div className="relative">
      {/* Video Background */}
      <div className="relative h-screen overflow-hidden">
        {/* Fallback background image */}
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2000&q=80')"
          }}
        ></div>
        
        {/* Video overlay */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        >
          <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4" />
          <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4" type="video/mp4" />
        </video>
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>
        
        {/* Hero Content */}
        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="text-center text-white max-w-5xl mx-auto px-4">
            <div className="mb-8">
              <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-gold-400 via-yellow-300 to-gold-500 bg-clip-text text-transparent">
                Royal Palace Hotel
              </h1>
              <p className="text-2xl md:text-3xl mb-4 text-gold-300 font-light">
                Where Luxury Meets Royalty
              </p>
              <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto">
                Experience unparalleled elegance in the heart of the city. A sanctuary of sophistication where every detail reflects the grandeur of royal hospitality.
              </p>
            </div>
            
            {/* Booking Form */}
            <div className="card max-w-4xl mx-auto bg-black/30 backdrop-blur-md border border-gold-500/30">
              <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <input
                  type="date"
                  className="input-field"
                  value={searchData.checkIn}
                  onChange={(e) => setSearchData({...searchData, checkIn: e.target.value})}
                  placeholder="Check-in"
                />
                <input
                  type="date"
                  className="input-field"
                  value={searchData.checkOut}
                  onChange={(e) => setSearchData({...searchData, checkOut: e.target.value})}
                  placeholder="Check-out"
                />
                <select
                  className="input-field"
                  value={searchData.roomType}
                  onChange={(e) => setSearchData({...searchData, roomType: e.target.value})}
                >
                  <option value="luxury-suite">Luxury Suite</option>
                  <option value="royal-suite">Royal Suite</option>
                  <option value="presidential-suite">Presidential Suite</option>
                  <option value="deluxe-room">Deluxe Room</option>
                </select>
                <button type="submit" className="bg-gradient-to-r from-gold-500 to-yellow-500 hover:from-gold-600 hover:to-yellow-600 text-black font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105">
                  Reserve Your Stay
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Royal Features Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gold-400 mb-4">Royal Amenities</h2>
            <p className="text-xl text-gray-300">Every detail crafted for the discerning guest</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center border border-gold-500/20">
              <div className="w-20 h-20 bg-gradient-to-r from-gold-500 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">👑</span>
              </div>
              <h3 className="text-2xl font-bold text-gold-400 mb-4">Royal Service</h3>
              <p className="text-gray-300">24/7 butler service, personalized attention, and exclusive privileges reserved for our distinguished guests.</p>
            </div>
            
            <div className="card text-center border border-gold-500/20">
              <div className="w-20 h-20 bg-gradient-to-r from-gold-500 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">🍷</span>
              </div>
              <h3 className="text-2xl font-bold text-gold-400 mb-4">Fine Dining</h3>
              <p className="text-gray-300">Michelin-starred restaurants, private dining rooms, and the finest wines from our extensive cellar.</p>
            </div>
            
            <div className="card text-center border border-gold-500/20">
              <div className="w-20 h-20 bg-gradient-to-r from-gold-500 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">💎</span>
              </div>
              <h3 className="text-2xl font-bold text-gold-400 mb-4">Luxury Spa</h3>
              <p className="text-gray-300">World-class spa treatments, private suites, and wellness experiences designed for ultimate relaxation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Room Showcase */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gold-400 mb-4">Royal Accommodations</h2>
            <p className="text-xl text-gray-300">Suites fit for royalty</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-4xl font-bold text-gold-400 mb-6">Presidential Suite</h3>
              <p className="text-lg text-gray-300 mb-6">
                Our crown jewel, the Presidential Suite spans over 3,000 square feet of pure luxury. 
                Featuring panoramic city views, a private terrace, grand piano, and dedicated butler service.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center text-gold-300">
                  <span className="text-2xl mr-3">✨</span>
                  <span>Private terrace with city views</span>
                </div>
                <div className="flex items-center text-gold-300">
                  <span className="text-2xl mr-3">✨</span>
                  <span>Grand piano and entertainment room</span>
                </div>
                <div className="flex items-center text-gold-300">
                  <span className="text-2xl mr-3">✨</span>
                  <span>24/7 dedicated butler service</span>
                </div>
                <div className="flex items-center text-gold-300">
                  <span className="text-2xl mr-3">✨</span>
                  <span>Private dining room for 12 guests</span>
                </div>
              </div>
              <div className="text-4xl font-bold text-gold-400 mb-4">$2,500</div>
              <p className="text-gray-400 mb-6">per night</p>
              <Link to="/rooms/presidential" className="bg-gradient-to-r from-gold-500 to-yellow-500 hover:from-gold-600 hover:to-yellow-600 text-black font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 inline-block">
                Reserve Presidential Suite
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                alt="Presidential Suite"
                className="rounded-lg shadow-2xl border border-gold-500/30"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gold-400 mb-4">Royal Testimonials</h2>
            <p className="text-xl text-gray-300">What our distinguished guests say</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center border border-gold-500/20">
              <div className="text-4xl mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-300 mb-6 italic">
                "An experience beyond compare. The Royal Palace Hotel exceeded every expectation. 
                The attention to detail is simply magnificent."
              </p>
              <div className="text-gold-400 font-semibold">- Her Majesty Queen Elizabeth</div>
            </div>
            
            <div className="card text-center border border-gold-500/20">
              <div className="text-4xl mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-300 mb-6 italic">
                "The epitome of luxury and sophistication. Every moment here feels like a royal experience. 
                Truly the finest hotel in the world."
              </p>
              <div className="text-gold-400 font-semibold">- Prince William</div>
            </div>
            
            <div className="card text-center border border-gold-500/20">
              <div className="text-4xl mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-300 mb-6 italic">
                "A sanctuary of elegance and refinement. The service is impeccable, 
                and the accommodations are fit for royalty."
              </p>
              <div className="text-gold-400 font-semibold">- Duchess of Cambridge</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
