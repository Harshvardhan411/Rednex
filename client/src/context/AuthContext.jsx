import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const login = () => {
    setIsLoggedIn(true);
    console.log("User logged in");
  };

  const logout = () => {
    setIsLoggedIn(false);
    console.log("User logged out");
  };

  return (
    // The 'value' prop here is what useAuth() retrieves. 
    // If this provider is missing in App.jsx, useAuth() returns undefined.
    <AuthContext.Provider value={{ isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);