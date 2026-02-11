import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Loader from './components/Loader'; // <--- Import Loader

// Pages
import Home from './pages/Home';
import OrderMedicine from './pages/OrderMedicine';
import MedicineDetail from './pages/MedicineDetail';
import RednexAI from './pages/RednexAI';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';
import MyOrders from './pages/MyOrders';
import Addresses from './pages/Addresses';
import Contact from './pages/Contact';

// Context
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';

const App = () => {
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';

  // Trigger Loader on Route Change
  useEffect(() => {
    setLoading(true);
    // Simulate loading time (e.g., 800ms) to ensure data "fetch" visual
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800); 

    return () => clearTimeout(timer);
  }, [location.pathname]); // Runs whenever path changes

  return (
    <AuthProvider> 
      <CartProvider>
        
        {/* Global Loader Overlay */}
        {loading && <Loader />}

        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', opacity: loading ? 0 : 1, transition: 'opacity 0.3s' }}>
          
          {!isAuthPage && <Navbar />}
          
          <div style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              
              <Route path="/rednex-ai" element={<RednexAI />} />
              <Route path="/order-medicine" element={<OrderMedicine />} />
              <Route path="/medicine/:id" element={<MedicineDetail />} />
              
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} /> 
              
              <Route path="/profile" element={<Profile />} />
              <Route path="/my-orders" element={<MyOrders />} />
              <Route path="/addresses" element={<Addresses />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </div>

          {!isAuthPage && <Footer />}
        </div>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;