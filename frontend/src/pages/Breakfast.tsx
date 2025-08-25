import { useState, useEffect } from 'react';
import { apiService, type Breakfast } from '../services/api';

const Breakfast = () => {
  const [selectedCategory, setSelectedCategory] = useState('continental');
  const [breakfastItems, setBreakfastItems] = useState<Breakfast[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchBreakfastMenu();
  }, []);

  const fetchBreakfastMenu = async () => {
    try {
      setLoading(true);
      const menuData = await apiService.getBreakfastMenu();
      setBreakfastItems(menuData);
    } catch (err) {
      setError('Failed to load breakfast menu. Please try again later.');
      console.error('Error fetching breakfast menu:', err);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    { id: 'continental', name: 'Continental Delights' },
    { id: 'english', name: 'English Royal Breakfast' },
    { id: 'international', name: 'International Cuisine' },
    { id: 'healthy', name: 'Healthy & Wellness' }
  ];

  const selectedCategoryData = breakfastItems.filter(item => item.category === selectedCategory);

  if (loading) {
    return (
      <div className="pt-20 min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold-500 mx-auto mb-4"></div>
          <p className="text-gold-400">Loading breakfast menu...</p>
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
            onClick={fetchBreakfastMenu}
            className="btn-primary"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 min-h-screen bg-black">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gold-400 mb-4">Royal Breakfast</h1>
          <p className="text-xl text-gray-300 mb-8">Start your day with culinary excellence</p>
          <div className="w-24 h-1 bg-gradient-to-r from-gold-500 to-yellow-500 mx-auto"></div>
        </div>

        {/* Breakfast Categories */}
        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-gold-500 to-yellow-500 text-black'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-gold-300'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Category Content */}
        {selectedCategoryData.length > 0 && (
          <div className="space-y-8">
            {/* Category Description */}
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gold-400 mb-4">
                {categories.find(cat => cat.id === selectedCategory)?.name}
              </h2>
              <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                Discover our exquisite selection of {selectedCategory} breakfast items
              </p>
            </div>

            {/* Menu Items */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {selectedCategoryData.map((item) => (
                <div key={item.id} className="card group hover:transform hover:scale-105 transition-all duration-300 border border-gold-500/20">
                  <div className="relative overflow-hidden rounded-lg mb-4">
                    <img
                      src={item.image_url || 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'}
                      alt={item.name}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      ${item.price}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gold-400 mb-2">{item.name}</h3>
                  <p className="text-gray-300 mb-4">{item.description}</p>
                  <button className="btn-secondary w-full">
                    Order Now
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Breakfast Experience */}
        <div className="mt-20">
          <div className="card border border-gold-500/20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gold-400 mb-6">The Royal Breakfast Experience</h2>
                <p className="text-lg text-gray-300 leading-relaxed mb-6">
                  Every morning at the Royal Palace Hotel is a celebration of culinary artistry. 
                  Our world-class chefs create breakfast experiences that are as memorable as they are delicious.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center text-gold-300">
                    <span className="text-2xl mr-3">✨</span>
                    <span>Fresh ingredients sourced daily from local markets</span>
                  </div>
                  <div className="flex items-center text-gold-300">
                    <span className="text-2xl mr-3">✨</span>
                    <span>Personalized service with dedicated breakfast attendants</span>
                  </div>
                  <div className="flex items-center text-gold-300">
                    <span className="text-2xl mr-3">✨</span>
                    <span>Private dining rooms available for special occasions</span>
                  </div>
                  <div className="flex items-center text-gold-300">
                    <span className="text-2xl mr-3">✨</span>
                    <span>Complimentary champagne service for special celebrations</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1551218808-94e220e084d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Royal Breakfast Experience"
                  className="rounded-lg shadow-2xl border border-gold-500/30"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Breakfast Hours */}
        <div className="mt-12 text-center">
          <div className="card border border-gold-500/20 max-w-md mx-auto">
            <h3 className="text-2xl font-bold text-gold-400 mb-4">Breakfast Hours</h3>
            <div className="space-y-2 text-gray-300">
              <p><span className="font-semibold">Monday - Friday:</span> 6:30 AM - 11:00 AM</p>
              <p><span className="font-semibold">Saturday - Sunday:</span> 7:00 AM - 12:00 PM</p>
              <p><span className="font-semibold">Holidays:</span> 7:00 AM - 12:00 PM</p>
            </div>
            <div className="mt-6">
              <p className="text-sm text-gray-400">Room service available 24/7</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Breakfast;
