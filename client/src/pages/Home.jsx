import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowRight, ShieldCheck, Truck, Clock, Sparkles } from 'lucide-react';
import { THEME } from '../theme';

const Home = () => {
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();

  const handleGetStarted = () => {
    if (isLoggedIn) {
      navigate('/order-medicine');
    } else {
      // Redirects to Signup if not logged in
      navigate('/signup');
    }
  };

  return (
    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", backgroundColor: 'white', minHeight: '100vh' }}>
      
      {/* Hero Section */}
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        padding: '6rem 2rem', 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        textAlign: 'center' 
      }}>
        
        <div style={{ 
          backgroundColor: '#f0fdf4', 
          color: '#166534', 
          padding: '0.5rem 1rem', 
          borderRadius: '9999px', 
          fontWeight: '600', 
          fontSize: '0.9rem', 
          marginBottom: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <Sparkles size={16} />
          <span>Your Trusted Online Pharmacy</span>
        </div>

        <h1 style={{ 
          fontSize: '4rem', 
          fontWeight: '800', 
          color: 'rgb(11, 43, 38)', 
          lineHeight: '1.1', 
          marginBottom: '1.5rem',
          maxWidth: '800px'
        }}>
          Healthcare Made <br />
          <span style={{ color: THEME.primary }}>Simple & Accessible</span>
        </h1>

        <p style={{ 
          fontSize: '1.25rem', 
          color: '#64748b', 
          maxWidth: '600px', 
          marginBottom: '3rem', 
          lineHeight: '1.6' 
        }}>
          Order medicines, consult with AI, and manage your health from the comfort of your home. Fast delivery, genuine products.
        </p>

        {/* GET STARTED BUTTON */}
        <button 
          onClick={handleGetStarted}
          className="btn-animate"
          style={{ 
            backgroundColor: 'rgb(11, 43, 38)', 
            color: 'white', 
            padding: '1rem 2.5rem', 
            borderRadius: '9999px', 
            border: 'none', 
            fontSize: '1.1rem', 
            fontWeight: '600', 
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            boxShadow: '0 10px 20px rgba(11, 43, 38, 0.2)'
          }}
        >
          Get Started
          <ArrowRight size={20} />
        </button>

      </div>

      {/* Features Grid */}
      <div style={{ backgroundColor: '#f8fafc', padding: '5rem 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          
          {/* Feature 1 */}
          <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '1.5rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
            <div style={{ width: '50px', height: '50px', backgroundColor: '#dcfce7', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', color: THEME.primary }}>
              <Truck size={24} />
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'rgb(11, 43, 38)', marginBottom: '0.5rem' }}>Super Fast Delivery</h3>
            <p style={{ color: '#64748b', lineHeight: '1.6' }}>We prioritize your health. Get your medicines delivered to your doorstep within hours.</p>
          </div>

          {/* Feature 2 */}
          <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '1.5rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
            <div style={{ width: '50px', height: '50px', backgroundColor: '#dcfce7', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', color: THEME.primary }}>
              <ShieldCheck size={24} />
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'rgb(11, 43, 38)', marginBottom: '0.5rem' }}>100% Genuine</h3>
            <p style={{ color: '#64748b', lineHeight: '1.6' }}>All medicines are sourced directly from manufacturers and undergo strict quality checks.</p>
          </div>

          {/* Feature 3 */}
          <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '1.5rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
            <div style={{ width: '50px', height: '50px', backgroundColor: '#dcfce7', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', color: THEME.primary }}>
              <Clock size={24} />
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'rgb(11, 43, 38)', marginBottom: '0.5rem' }}>24/7 Support</h3>
            <p style={{ color: '#64748b', lineHeight: '1.6' }}>Our pharmacists and support team are available round the clock to assist you.</p>
          </div>

        </div>
      </div>

    </div>
  );
};

export default Home;