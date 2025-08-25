import { useState } from 'react';

const Scenes = () => {
  const [selectedCategory, setSelectedCategory] = useState('landmarks');

  const attractions = [
    {
      id: 'landmarks',
      name: 'Historic Landmarks',
      description: 'Discover the rich history and architectural marvels',
      items: [
        {
          name: 'Royal Palace Gardens',
          description: 'Stunning 18th-century gardens with fountains and sculptures',
          distance: '0.2 km',
          image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
          features: ['Guided tours available', 'Photography permitted', 'Café on site']
        },
        {
          name: 'Cathedral of St. Michael',
          description: 'Gothic cathedral with breathtaking stained glass windows',
          distance: '0.8 km',
          image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
          features: ['Religious services', 'Architectural tours', 'Organ concerts']
        },
        {
          name: 'Victorian Clock Tower',
          description: 'Iconic clock tower with panoramic city views',
          distance: '1.2 km',
          image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
          features: ['Observation deck', 'Historical exhibits', 'Gift shop']
        }
      ]
    },
    {
      id: 'culture',
      name: 'Cultural Venues',
      description: 'Immerse yourself in arts, music, and culture',
      items: [
        {
          name: 'Royal Opera House',
          description: 'World-class opera and ballet performances',
          distance: '0.5 km',
          image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
          features: ['Backstage tours', 'Fine dining', 'VIP packages']
        },
        {
          name: 'National Art Gallery',
          description: 'Extensive collection of classical and modern art',
          distance: '1.0 km',
          image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
          features: ['Free admission', 'Art workshops', 'Café and restaurant']
        },
        {
          name: 'Royal Museum',
          description: 'Historical artifacts and royal collections',
          distance: '0.7 km',
          image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
          features: ['Interactive exhibits', 'Guided tours', 'Gift shop']
        }
      ]
    },
    {
      id: 'nature',
      name: 'Natural Beauty',
      description: 'Explore parks, gardens, and scenic landscapes',
      items: [
        {
          name: 'Royal Botanical Gardens',
          description: '50 acres of stunning gardens and greenhouses',
          distance: '2.1 km',
          image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
          features: ['Butterfly house', 'Garden tours', 'Tea room']
        },
        {
          name: 'Riverside Promenade',
          description: 'Scenic walking path along the river',
          distance: '0.3 km',
          image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
          features: ['Boat rentals', 'Riverside dining', 'Cycling paths']
        },
        {
          name: 'Hilltop Park',
          description: 'Panoramic views of the entire city',
          distance: '3.5 km',
          image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
          features: ['Hiking trails', 'Picnic areas', 'Sunset viewing']
        }
      ]
    },
    {
      id: 'shopping',
      name: 'Shopping & Entertainment',
      description: 'Luxury shopping, dining, and entertainment districts',
      items: [
        {
          name: 'Royal Shopping Arcade',
          description: 'Luxury boutiques and designer stores',
          distance: '0.4 km',
          image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
          features: ['Personal shoppers', 'VIP services', 'Exclusive brands']
        },
        {
          name: 'Entertainment District',
          description: 'Theaters, cinemas, and nightlife venues',
          distance: '1.5 km',
          image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
          features: ['Live performances', 'Fine dining', 'Bars and clubs']
        },
        {
          name: 'Artisan Market',
          description: 'Local crafts, antiques, and unique finds',
          distance: '0.9 km',
          image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
          features: ['Handmade goods', 'Local artists', 'Street food']
        }
      ]
    }
  ];

  const selectedCategoryData = attractions.find(cat => cat.id === selectedCategory);

  return (
    <div className="pt-20 min-h-screen bg-black">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gold-400 mb-4">Scenes & Attractions</h1>
          <p className="text-xl text-gray-300 mb-8">Discover the beauty and culture surrounding our hotel</p>
          <div className="w-24 h-1 bg-gradient-to-r from-gold-500 to-yellow-500 mx-auto"></div>
        </div>

        {/* Category Navigation */}
        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-4">
            {attractions.map((category) => (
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
        {selectedCategoryData && (
          <div className="space-y-8">
            {/* Category Description */}
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gold-400 mb-4">{selectedCategoryData.name}</h2>
              <p className="text-lg text-gray-300 max-w-2xl mx-auto">{selectedCategoryData.description}</p>
            </div>

            {/* Attractions Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {selectedCategoryData.items.map((item, index) => (
                <div key={index} className="card border border-gold-500/20 group hover:transform hover:scale-105 transition-all duration-300">
                  <div className="relative overflow-hidden rounded-lg mb-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {item.distance}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gold-400 mb-2">{item.name}</h3>
                  <p className="text-gray-300 mb-4">{item.description}</p>
                  <div className="space-y-2 mb-4">
                    {item.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-sm text-gray-400">
                        <span className="text-gold-400 mr-2">•</span>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  <button className="btn-secondary w-full">
                    Learn More
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Hotel Location Map */}
        <div className="mt-20">
          <div className="card border border-gold-500/20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gold-400 mb-6">Perfect Location</h2>
                <p className="text-lg text-gray-300 mb-6">
                  The Royal Palace Hotel is strategically located in the heart of the city, 
                  providing easy access to all major attractions, cultural venues, and entertainment districts.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center text-gold-300">
                    <span className="text-2xl mr-3">📍</span>
                    <span>Walking distance to major attractions</span>
                  </div>
                  <div className="flex items-center text-gold-300">
                    <span className="text-2xl mr-3">🚗</span>
                    <span>Complimentary shuttle service available</span>
                  </div>
                  <div className="flex items-center text-gold-300">
                    <span className="text-2xl mr-3">🎫</span>
                    <span>Concierge can arrange tickets and tours</span>
                  </div>
                  <div className="flex items-center text-gold-300">
                    <span className="text-2xl mr-3">👑</span>
                    <span>VIP access to exclusive venues</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="bg-gray-800 rounded-lg p-8 text-center">
                  <div className="text-6xl mb-4">🗺️</div>
                  <h3 className="text-xl font-bold text-gold-400 mb-2">Interactive Map</h3>
                  <p className="text-gray-300 mb-4">Explore all attractions around the hotel</p>
                  <button className="btn-primary">
                    View Full Map
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Concierge Services */}
        <div className="mt-12 text-center">
          <div className="card border border-gold-500/20 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gold-400 mb-4">Concierge Services</h3>
            <p className="text-gray-300 mb-6">
              Our dedicated concierge team can help you plan the perfect day exploring the city's attractions.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-300">
              <div className="flex items-center">
                <span className="text-gold-400 mr-2">✓</span>
                <span>Ticket reservations and bookings</span>
              </div>
              <div className="flex items-center">
                <span className="text-gold-400 mr-2">✓</span>
                <span>Private guided tours</span>
              </div>
              <div className="flex items-center">
                <span className="text-gold-400 mr-2">✓</span>
                <span>Transportation arrangements</span>
              </div>
              <div className="flex items-center">
                <span className="text-gold-400 mr-2">✓</span>
                <span>Restaurant recommendations</span>
              </div>
            </div>
            <div className="mt-6">
              <button className="btn-primary">
                Contact Concierge
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Scenes;
