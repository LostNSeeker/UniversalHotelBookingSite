import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { adminApiService } from './services/api';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Rooms from './pages/Rooms';
import Bookings from './pages/Bookings';
import Users from './pages/Users';
import Breakfast from './pages/Breakfast';
import Orders from './pages/Orders';
import Experiences from './pages/Experiences';
import Layout from './components/Layout';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const token = adminApiService.getToken();
    if (token) {
      try {
        await adminApiService.getCurrentUser();
        setIsAuthenticated(true);
      } catch (error) {
        adminApiService.clearToken();
        setIsAuthenticated(false);
      }
    }
    setLoading(false);
  };

  const handleLogin = async (email: string, password: string) => {
    try {
      await adminApiService.login({ email, password });
      setIsAuthenticated(true);
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Invalid credentials' };
    }
  };

  const handleLogout = () => {
    adminApiService.clearToken();
    setIsAuthenticated(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-blue-400">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Router>
      <Layout onLogout={handleLogout}>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/rooms" element={<Rooms />} />
          <Route path="/bookings" element={<Bookings />} />
          <Route path="/users" element={<Users />} />
          <Route path="/breakfast" element={<Breakfast />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/experiences" element={<Experiences />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
