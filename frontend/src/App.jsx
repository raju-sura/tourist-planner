import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Destinations from './pages/Destinations';
import MyTrip from './pages/MyTrip';
import AuthService from './services/auth.service';
import { TripProvider } from './context/TripContext';
import Layout from './components/Layout';

const App = () => {
  const [currentUser, setCurrentUser] = useState(undefined);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const user = AuthService.getCurrentUser();
    if (user) {
      setCurrentUser(user);
    } else {
      if (location.pathname !== '/register' && location.pathname !== '/') {
        navigate('/');
      }
    }
  }, [navigate, location.pathname]);

  return (
    <TripProvider>
      <div className="min-h-screen">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          {/* Protected Routes wrapped in Dashboard Layout */}
          <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
          <Route path="/destinations" element={<Layout><Destinations /></Layout>} />
          <Route path="/mytrip" element={<Layout><MyTrip /></Layout>} />
        </Routes>
      </div>
    </TripProvider>
  );
};

export default App;
