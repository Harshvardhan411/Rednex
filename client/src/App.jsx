import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Loader from './components/Loader';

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
import OrderDetails from './pages/OrderDetails';
import Chatbot from './pages/Chatbot';

// Admin Pages
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import TodayOrders from './pages/TodayOrders';
import MonthlyOrders from './pages/MonthlyOrders'; // <--- Import new page
import StockManagement from './pages/StockManagement';
import OrderHistory from './pages/OrderHistory';
import PaymentTransactions from './pages/PaymentTransactions';
import DeliveryStatus from './pages/DeliveryStatus';


// Context
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';

const App = () => {
  const location = useLocation();
  const [loading, setLoading] = useState(false);

  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';
  
  // Logic to hide Nav/Footer on any /admin route
  const isAdminRoute = location.pathname.startsWith('/admin');

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800); 
    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <AuthProvider> 
      <CartProvider>
        
        {loading && <Loader />}

        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', opacity: loading ? 0 : 1, transition: 'opacity 0.3s' }}>
          
          {/* Hide Navbar on Auth and Admin pages */}
          {!isAuthPage && !isAdminRoute && <Navbar />}
          
          <div style={{ flex: 1 }}>
            <Routes>
              {/* User Routes */}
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
              <Route path="/order/:orderId" element={<OrderDetails/>} />
              <Route path="/chatbot" element={<Chatbot />} />
    

              {/* Admin Routes */}
              <Route path="/admin-panel" element={<AdminLogin />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/todays-orders" element={<TodayOrders />} />
              <Route path="/admin/monthly-orders" element={<MonthlyOrders />} /> 
              <Route path="/admin/stock" element={<StockManagement />} />
              <Route path="/admin/history" element={<OrderHistory />} />
              <Route path="/admin/payments" element={<PaymentTransactions />} />
              <Route path="/admin/delivery" element={<DeliveryStatus />} />

            </Routes>
          </div>

          {/* Hide Footer on Auth and Admin pages */}
          {!isAuthPage && !isAdminRoute && <Footer />}
        </div>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;