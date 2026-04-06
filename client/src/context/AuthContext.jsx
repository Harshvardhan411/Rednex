import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  // NEW: State to hold the logged-in user's ID
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    // Check local storage on load
    const storedUserId = localStorage.getItem('userId');
    if (storedUserId) {
      setIsLoggedIn(true);
      setUserId(storedUserId);
    }
  }, []);

  // UPDATED: Accept userId when logging in
  const login = (id) => {
    setIsLoggedIn(true);
    setUserId(id);
    localStorage.setItem('userId', id); // Save it so it persists on refresh
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUserId(null);
    localStorage.removeItem('userId');
  };

  // UPDATED: Pass userId down in the value object
  return (
    <AuthContext.Provider value={{ isLoggedIn, userId, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);