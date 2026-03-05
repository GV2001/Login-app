import { useState, useEffect } from 'react';

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check if user is authenticated on mount
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        const user = JSON.parse(userStr);
        // Validate that user object has required properties
        if (user && user.username) {
          setIsAuthenticated(true);
        } else {
          // Clear invalid data
          localStorage.removeItem('user');
        }
      } catch (error) {
        // Clear corrupted data
        localStorage.removeItem('user');
      }
    }
  }, []);

  const login = (userData) => {
    if (userData && userData.username) {
      localStorage.setItem('user', JSON.stringify(userData));
      setIsAuthenticated(true);
    }
  };

  const logout = () => {
    localStorage.removeItem('user');
    setIsAuthenticated(false);
  };

  const getUser = () => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        return JSON.parse(userStr);
      } catch (error) {
        return null;
      }
    }
    return null;
  };

  return { isAuthenticated, login, logout, getUser };
};
