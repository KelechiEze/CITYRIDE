import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Preloader from './components/Preloader';
import Home from './pages/Home';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import DashboardLayout from './layouts/DashboardLayout';
import Overview from './pages/dashboard/Overview';
import BookRide from './pages/dashboard/BookRide';
import MyTrips from './pages/dashboard/MyTrips';
import Profile from './pages/dashboard/Profile';

// Mock protected route component
const ProtectedRoute: React.FC<{ isAuthenticated: boolean; children: React.ReactNode }> = ({ isAuthenticated, children }) => {
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Check if user was previously authenticated
    const checkAuthStatus = () => {
      try {
        const authStatus = localStorage.getItem('isAuthenticated');
        const authTimestamp = localStorage.getItem('authTimestamp');
        
        if (authStatus === 'true' && authTimestamp) {
          // Optional: Check if authentication is still valid (e.g., within 24 hours)
          const timestamp = parseInt(authTimestamp);
          const now = Date.now();
          const twentyFourHours = 24 * 60 * 60 * 1000;
          
          if (now - timestamp < twentyFourHours) {
            setIsAuthenticated(true);
          } else {
            // Authentication expired, clear storage
            localStorage.removeItem('isAuthenticated');
            localStorage.removeItem('authTimestamp');
          }
        }
      } catch (error) {
        console.error('Error checking authentication status:', error);
      }
    };

    checkAuthStatus();
    
    // Only show preloader on initial landing page load
    if (location.pathname === '/') {
      const timer = setTimeout(() => {
        setLoading(false);
      }, 2000); // Match your preloader duration
      return () => clearTimeout(timer);
    } else {
      setLoading(false);
    }
  }, [location.pathname]);

  const handleLogin = () => {
    setIsAuthenticated(true);
    // Store authentication state in localStorage
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('authTimestamp', Date.now().toString());
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    // Clear authentication state from localStorage
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('authTimestamp');
    // Optional: Clear any other user-related data
    localStorage.removeItem('userTrips');
    sessionStorage.removeItem('currentBooking');
  };

  const handleSignUp = () => {
    setIsAuthenticated(true);
    // Store authentication state in localStorage
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('authTimestamp', Date.now().toString());
  };

  if (loading && location.pathname === '/') {
    return <Preloader onFinished={() => setLoading(false)} />;
  }

  return (
    <div className="bg-[#F8F7F2] text-gray-800 min-h-screen overflow-x-hidden">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route 
            path="/login" 
            element={
              isAuthenticated ? 
                <Navigate to="/dashboard/overview" replace /> : 
                <Login onLogin={handleLogin} />
            } 
          />
          <Route 
            path="/signup" 
            element={
              isAuthenticated ? 
                <Navigate to="/dashboard/overview" replace /> : 
                <SignUp onSignUp={handleSignUp} />
            } 
          />
          <Route
            path="/dashboard/*"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <DashboardLayout onLogout={handleLogout}>
                  <Routes>
                    <Route path="overview" element={<Overview />} />
                    <Route path="book" element={<BookRide />} />
                    <Route path="trips" element={<MyTrips />} />
                    <Route path="profile" element={<Profile />} />
                    {/* Redirect any unknown dashboard routes to overview */}
                    <Route path="*" element={<Navigate to="overview" />} />
                  </Routes>
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          {/* Redirect based on authentication status */}
          <Route 
            path="*" 
            element={
              <Navigate to={isAuthenticated ? "/dashboard/overview" : "/"} replace />
            } 
          />
        </Routes>
    </div>
  );
};

export default App;