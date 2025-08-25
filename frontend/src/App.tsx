import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Account from './pages/Account';
import Hotels from './pages/Hotels';
import Breakfast from './pages/Breakfast';
import Scenes from './pages/Scenes';
import Experience from './pages/Experience';
import PresidentialSuite from './pages/rooms/PresidentialSuite';
import RoyalSuite from './pages/rooms/RoyalSuite';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Footer from './components/Footer';

interface User {
  id: number;
  email: string;
  full_name: string;
  is_active: boolean;
}

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (error) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-gray-950">
        <Navbar user={user} onLogout={handleLogout} />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/hotels" element={<Hotels />} />
            <Route path="/breakfast" element={<Breakfast />} />
            <Route path="/scenes" element={<Scenes />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/rooms/presidential" element={<PresidentialSuite />} />
            <Route path="/rooms/royal" element={<RoyalSuite />} />
            <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
            <Route path="/signup" element={user ? <Navigate to="/" /> : <Signup />} />
            <Route path="/account" element={user ? <Account user={user} /> : <Navigate to="/login" />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
