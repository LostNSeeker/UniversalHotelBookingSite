import { useState } from 'react';

const Experience = () => {
  const [selectedExperience, setSelectedExperience] = useState('spa');

  const experiences = [
    {
      id: 'spa',
      name: 'Royal Spa & Wellness',
      description: 'Rejuvenate your body and mind with our world-class spa treatments',
      items: [
        {
          name: 'Royal Massage Therapy',
          description: 'Luxurious massage treatments using premium oils and techniques',
          duration: '60-120 min',
          image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
          features: ['Swedish massage', 'Deep tissue massage', 'Hot stone therapy', 'Aromatherapy']
        },
        {
          name: 'Facial Treatments',
          description: 'Advanced skincare treatments for radiant, healthy skin',
          duration: '45-90 min',
          image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
          features: ['Anti-aging facials', 'Hydrating treatments', 'Acne solutions', 'Brightening masks']
        },
        {
          name: 'Wellness Packages',
          description: 'Comprehensive wellness experiences combining multiple treatments',
          duration: '3-6 hours',
          image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
          features: ['Full body treatments', 'Sauna and steam rooms', 'Private relaxation areas', 'Refreshments included']
        }
      ]
    },
    {
      id: 'dining',
      name: 'Fine Dining Experiences',
      description: 'Culinary excellence with world-renowned chefs and exclusive dining venues',
      items: [
        {
          name: 'Chef\'s Table Experience',
          description: 'Intimate dining with our executive chef in a private kitchen setting',
          duration: '3-4 hours',
          image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
          features: ['Multi-course tasting menu', 'Wine pairing', 'Chef interaction', 'Exclusive recipes']
        },
        {
          name: 'Rooftop Dining',
          description: 'Al fresco dining with panoramic city views and romantic ambiance',
          duration: '2-3 hours',
          image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
          features: ['Seasonal menus', 'Craft cocktails', 'Live music', 'Private cabanas']
        },
        {
          name: 'Wine Cellar Experience',
          description: 'Exclusive wine tasting in our historic underground cellar',
          duration: '2 hours',
          image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
          features: ['Rare wine selection', 'Expert sommelier', 'Cheese pairing', 'Educational tasting']
        }
      ]
    },
    {
      id: 'activities',
      name: 'Royal Activities',
      description: 'Unique experiences and activities designed for the discerning guest',
      items: [
        {
          name: 'Private Art Tours',
          description: 'Guided tours of our extensive art collection and temporary exhibitions',
          duration: '1-2 hours',
          image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
          features: ['Expert art historian', 'Exclusive access', 'Interactive sessions', 'Refreshments']
        },
        {
          name: 'Cooking Classes',
          description: 'Learn culinary techniques from our master chefs in private sessions',
          duration: '3-4 hours',
          image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
          features: ['Hands-on instruction', 'Recipe book included', 'Wine pairing', 'Take-home creations']
        },
        {
          name: 'Royal Tea Ceremony',
          description: 'Traditional tea ceremony with premium teas and delicate pastries',
          duration: '1.5 hours',
          image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
          features: ['Traditional ceremony', 'Premium tea selection', 'Artisan pastries', 'Cultural education']
        }
      ]
    },
    {
      id: 'events',
      name: 'Special Events',
      description: 'Celebrate life\'s special moments in our elegant venues',
      items: [
        {
          name: 'Wedding Celebrations',
          description: 'Magical wedding ceremonies and receptions in our grand ballroom',
          duration: 'Full day',
          image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
          features: ['Wedding planning service', 'Custom catering', 'Photography packages', 'Honeymoon suites']
        },
        {
          name: 'Corporate Events',
          description: 'Professional meetings and conferences in sophisticated settings',
          duration: 'Half to full day',
          image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
          features: ['State-of-the-art facilities', 'Catering services', 'Technical support', 'Team building activities']
        },
        {
          name: 'Private Parties',
          description: 'Intimate gatherings and celebrations in exclusive venues',
          duration: '3-6 hours',
          image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
          features: ['Custom decorations', 'Specialty catering', 'Entertainment options', 'VIP service']
        }
      ]
    }
  ];

  const selectedExperienceData = experiences.find(exp => exp.id === selectedExperience);

  return (
    <div className="pt-20 min-h-screen bg-black">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gold-400 mb-4">Royal Experience</h1>
          <p className="text-xl text-gray-300 mb-8">Immerse yourself in luxury and create unforgettable memories</p>
          <div className="w-24 h-1 bg-gradient-to-r from-gold-500 to-yellow-500 mx-auto"></div>
        </div>

        {/* Experience Categories */}
        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-4">
            {experiences.map((experience) => (
              <button
                key={experience.id}
                onClick={() => setSelectedExperience(experience.id)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  selectedExperience === experience.id
                    ? 'bg-gradient-to-r from-gold-500 to-yellow-500 text-black'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-gold-300'
                }`}
              >
                {experience.name}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Experience Content */}
        {selectedExperienceData && (
          <div className="space-y-8">
            {/* Experience Description */}
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gold-400 mb-4">{selectedExperienceData.name}</h2>
              <p className="text-lg text-gray-300 max-w-2xl mx-auto">{selectedExperienceData.description}</p>
            </div>

            {/* Experience Items */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {selectedExperienceData.items.map((item, index) => (
                <div key={index} className="card border border-gold-500/20 group hover:transform hover:scale-105 transition-all duration-300">
                  <div className="relative overflow-hidden rounded-lg mb-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-gold-400 mb-2">{item.name}</h3>
                  <p className="text-gray-300 mb-3">{item.description}</p>
                  <div className="text-sm text-gold-300 mb-4">
                    <span className="font-semibold">Duration:</span> {item.duration}
                  </div>
                  <div className="space-y-2 mb-4">
                    {item.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-sm text-gray-400">
                        <span className="text-gold-400 mr-2">✨</span>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  <button className="btn-secondary w-full">
                    Book Experience
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Royal Service Promise */}
        <div className="mt-20">
          <div className="card border border-gold-500/20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gold-400 mb-6">The Royal Service Promise</h2>
                <p className="text-lg text-gray-300 mb-6">
                  Every experience at the Royal Palace Hotel is crafted with meticulous attention to detail, 
                  ensuring that every moment exceeds your expectations and creates lasting memories.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center text-gold-300">
                    <span className="text-2xl mr-3">👑</span>
                    <span>Personalized service tailored to your preferences</span>
                  </div>
                  <div className="flex items-center text-gold-300">
                    <span className="text-2xl mr-3">💎</span>
                    <span>Exclusive access to premium facilities and services</span>
                  </div>
                  <div className="flex items-center text-gold-300">
                    <span className="text-2xl mr-3">🌟</span>
                    <span>World-class professionals and expert staff</span>
                  </div>
                  <div className="flex items-center text-gold-300">
                    <span className="text-2xl mr-3">🎯</span>
                    <span>Uncompromising quality in every detail</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Royal Service"
                  className="rounded-lg shadow-2xl border border-gold-500/30"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Booking Information */}
        <div className="mt-12 text-center">
          <div className="card border border-gold-500/20 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gold-400 mb-4">Reserve Your Royal Experience</h3>
            <p className="text-gray-300 mb-6">
              Contact our concierge team to customize your perfect royal experience.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-300 mb-6">
              <div className="flex items-center">
                <span className="text-gold-400 mr-2">📞</span>
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center">
                <span className="text-gold-400 mr-2">✉️</span>
                <span>concierge@royalpalace.com</span>
              </div>
              <div className="flex items-center">
                <span className="text-gold-400 mr-2">🕒</span>
                <span>24/7 availability</span>
              </div>
              <div className="flex items-center">
                <span className="text-gold-400 mr-2">👑</span>
                <span>VIP booking service</span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">
                Book Now
              </button>
              <button className="btn-secondary">
                View Brochure
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience;
