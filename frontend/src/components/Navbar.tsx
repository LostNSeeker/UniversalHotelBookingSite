import { useState } from 'react';
import { Link } from 'react-router-dom';

interface User {
  id: number;
  email: string;
  full_name: string;
  is_active: boolean;
}

interface NavbarProps {
  user: User | null;
  onLogout: () => void;
}

const Navbar = ({ user, onLogout }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-gold-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <span className="text-2xl">👑</span>
              <span className="text-xl font-bold text-gold-400">Royal Palace Hotel</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-300 hover:text-gold-400 transition-colors duration-300">
              Home
            </Link>
            <Link to="/hotels" className="text-gray-300 hover:text-gold-400 transition-colors duration-300">
              Rooms & Suites
            </Link>
            <Link to="/breakfast" className="text-gray-300 hover:text-gold-400 transition-colors duration-300">
              Royal Breakfast
            </Link>
            <Link to="/scenes" className="text-gray-300 hover:text-gold-400 transition-colors duration-300">
              Scenes & Attractions
            </Link>
            <Link to="/experience" className="text-gray-300 hover:text-gold-400 transition-colors duration-300">
              Royal Experience
            </Link>
            <Link to="/about" className="text-gray-300 hover:text-gold-400 transition-colors duration-300">
              About
            </Link>
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-gray-300">Welcome, {user.full_name}</span>
                <button
                  onClick={onLogout}
                  className="text-gray-300 hover:text-gold-400 transition-colors duration-300"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/login" className="text-gray-300 hover:text-gold-400 transition-colors duration-300">
                Login
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-gold-400 focus:outline-none focus:text-gold-400"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-black/95 border-t border-gold-500/20">
              <Link
                to="/"
                className="block px-3 py-2 text-gray-300 hover:text-gold-400 transition-colors duration-300"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/hotels"
                className="block px-3 py-2 text-gray-300 hover:text-gold-400 transition-colors duration-300"
                onClick={() => setIsOpen(false)}
              >
                Rooms & Suites
              </Link>
              <Link
                to="/breakfast"
                className="block px-3 py-2 text-gray-300 hover:text-gold-400 transition-colors duration-300"
                onClick={() => setIsOpen(false)}
              >
                Royal Breakfast
              </Link>
              <Link
                to="/scenes"
                className="block px-3 py-2 text-gray-300 hover:text-gold-400 transition-colors duration-300"
                onClick={() => setIsOpen(false)}
              >
                Scenes & Attractions
              </Link>
              <Link
                to="/experience"
                className="block px-3 py-2 text-gray-300 hover:text-gold-400 transition-colors duration-300"
                onClick={() => setIsOpen(false)}
              >
                Royal Experience
              </Link>
              <Link
                to="/about"
                className="block px-3 py-2 text-gray-300 hover:text-gold-400 transition-colors duration-300"
                onClick={() => setIsOpen(false)}
              >
                About
              </Link>
              {user ? (
                <>
                  <div className="px-3 py-2 text-gray-300">
                    Welcome, {user.full_name}
                  </div>
                  <button
                    onClick={() => {
                      onLogout();
                      setIsOpen(false);
                    }}
                    className="block w-full text-left px-3 py-2 text-gray-300 hover:text-gold-400 transition-colors duration-300"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  className="block px-3 py-2 text-gray-300 hover:text-gold-400 transition-colors duration-300"
                  onClick={() => setIsOpen(false)}
                >
                  Login
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
