const About = () => {
  const teamMembers = [
    {
      name: "Sir William Montgomery",
      role: "General Manager",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
      bio: "With over 25 years of experience in luxury hospitality, Sir William ensures every guest receives royal treatment."
    },
    {
      name: "Chef Pierre Dubois",
      role: "Executive Chef",
      image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
      bio: "Award-winning chef with three Michelin stars, creating culinary masterpieces fit for royalty."
    },
    {
      name: "Lady Victoria Spencer",
      role: "Director of Guest Relations",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
      bio: "Ensuring every guest's experience exceeds the highest standards of royal hospitality."
    }
  ];

  const stats = [
    { number: "150+", label: "Years of Excellence" },
    { number: "5", label: "Michelin Stars" },
    { number: "100%", label: "Guest Satisfaction" },
    { number: "24/7", label: "Royal Service" }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <h1 className="text-6xl md:text-7xl font-bold text-gold-400 mb-6">
              Our Royal Legacy
            </h1>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto">
              For over 150 years, the Royal Palace Hotel has stood as a beacon of luxury and sophistication, 
              serving distinguished guests from around the world with unparalleled elegance and royal hospitality.
            </p>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl font-bold text-gold-400 mb-6">A Century of Royalty</h2>
              <p className="text-lg text-gray-300 mb-6">
                Founded in 1873, the Royal Palace Hotel was originally built as a private residence for the Duke of Westminster. 
                The magnificent architecture, inspired by the grand palaces of Europe, has been meticulously preserved and enhanced 
                to create the most luxurious hotel experience in the world.
              </p>
              <p className="text-lg text-gray-300 mb-6">
                Every corner of our hotel tells a story of elegance and refinement. From the hand-carved marble staircases 
                to the crystal chandeliers that have witnessed countless royal celebrations, every detail reflects our commitment 
                to preserving the grandeur of a bygone era while providing modern luxury.
              </p>
              <div className="flex space-x-4">
                <div className="flex items-center text-gold-400">
                  <span className="text-2xl mr-2">👑</span>
                  <span>Royal Heritage</span>
                </div>
                <div className="flex items-center text-gold-400">
                  <span className="text-2xl mr-2">🏛️</span>
                  <span>Historic Architecture</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                alt="Royal Palace Hotel"
                className="rounded-lg shadow-2xl border border-gold-500/30"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl md:text-6xl font-bold text-gold-400 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-400 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gold-400 mb-4">Royal Leadership</h2>
            <p className="text-xl text-gray-300">
              Our distinguished team ensures every guest receives royal treatment
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="card text-center group hover:transform hover:scale-105 transition-all duration-300 border border-gold-500/20">
                <div className="relative mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-40 h-40 rounded-full mx-auto object-cover border-4 border-gold-500/30 group-hover:border-gold-400 transition-colors duration-300"
                  />
                </div>
                <h3 className="text-2xl font-bold text-gold-400 mb-2">{member.name}</h3>
                <p className="text-gold-300 font-medium mb-4">{member.role}</p>
                <p className="text-gray-300">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gold-400 mb-4">Royal Values</h2>
            <p className="text-xl text-gray-300">
              The principles that guide our commitment to excellence
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center border border-gold-500/20">
              <div className="w-20 h-20 bg-gradient-to-r from-gold-500 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">👑</span>
              </div>
              <h3 className="text-2xl font-bold text-gold-400 mb-4">Excellence</h3>
              <p className="text-gray-300">
                We strive for perfection in every aspect of our service, maintaining the highest standards of royal hospitality.
              </p>
            </div>
            
            <div className="card text-center border border-gold-500/20">
              <div className="w-20 h-20 bg-gradient-to-r from-gold-500 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">💎</span>
              </div>
              <h3 className="text-2xl font-bold text-gold-400 mb-4">Heritage</h3>
              <p className="text-gray-300">
                Honoring our rich history while embracing innovation to create timeless experiences for our distinguished guests.
              </p>
            </div>
            
            <div className="card text-center border border-gold-500/20">
              <div className="w-20 h-20 bg-gradient-to-r from-gold-500 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">🌟</span>
              </div>
              <h3 className="text-2xl font-bold text-gold-400 mb-4">Luxury</h3>
              <p className="text-gray-300">
                Creating extraordinary moments that exceed expectations and provide the ultimate in sophisticated living.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
