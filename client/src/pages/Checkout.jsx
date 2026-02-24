import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { MapPin, Tag, CreditCard, User, ShieldCheck } from 'lucide-react';
import { THEME } from '../theme';

const Checkout = () => {
  const { cart } = useCart(); // Removed clearCart for now
  const { user } = useAuth();
  // const navigate = useNavigate(); // Not needed right now

  const [coupon, setCoupon] = useState('');
  const [selectedPayment, setSelectedPayment] = useState('upi');

  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false,
  );

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Calculations
  const itemTotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const deliveryFee = itemTotal > 500 ? 0 : 40;
  const discount = 0; 
  const grandTotal = itemTotal + deliveryFee - discount;

  // UPDATED: Button handler - No redirect
  const handlePlaceOrder = () => {
    // Simply log or alert without moving pages
    console.log("Payment Method Selected:", selectedPayment);
    alert('Payment processing logic will go here. No redirection.');
    // clearCart(); // Commented out to keep items for testing
    // navigate('/'); // Commented out to prevent redirect
  };

  return (
    <div
      style={{
        padding: isMobile ? '1.5rem 1rem 3rem 1rem' : '2rem 2rem 4rem 2rem',
        minHeight: '100vh',
        backgroundColor: '#f8fafc',
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        width: '100%',
        boxSizing: 'border-box',
        overflowX: 'hidden',
      }}
    >
      
      <div
        style={{
          maxWidth: isMobile ? '100%' : '1200px',
          width: '100%',
          margin: '0 auto',
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          gap: '1.5rem',
          alignItems: isMobile ? 'stretch' : 'flex-start',
          flexWrap: isMobile ? 'nowrap' : 'wrap',
          boxSizing: 'border-box',
        }}
      >
        
        {/* --- LEFT SIDE: Checkout Details --- */}
        <div style={{ flex: 2, minWidth: isMobile ? '100%' : '350px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* 1. Delivering To */}
          <div style={{ backgroundColor: 'white', borderRadius: '1rem', padding: '1.5rem', border: '1px solid #e2e8f0' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: THEME.primary, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <User size={20} /> Delivering to
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', color: '#334155' }}>
              <span style={{ fontSize: '1.1rem', fontWeight: '600' }}>John Doe</span>
              <span style={{ color: '#64748b' }}>+91 98765 43210</span>
              <span style={{ color: '#64748b' }}>johndoe@example.com</span>
            </div>
          </div>

          {/* 2. Delivery Address */}
          <div style={{ backgroundColor: 'white', borderRadius: '1rem', padding: '1.5rem', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: THEME.primary, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={20} /> Delivery Address
              </h2>
              <button style={{ color: THEME.primary, background: 'none', border: 'none', fontWeight: '600', cursor: 'pointer' }}>Change</button>
            </div>
            
            <div style={{ 
              border: `1px solid ${THEME.primary}`, 
              backgroundColor: '#f0fdf4', 
              borderRadius: '0.75rem', 
              padding: '1rem',
              display: 'flex',
              gap: '1rem',
              alignItems: 'flex-start'
            }}>
               <input type="radio" checked readOnly style={{ marginTop: '0.25rem', accentColor: THEME.primary }} />
               <div>
                 <span style={{ display: 'block', fontWeight: '600', color: '#1e293b', marginBottom: '0.25rem' }}>Home</span>
                 <p style={{ margin: 0, color: '#475569', fontSize: '0.95rem', lineHeight: '1.5' }}>
                   B-404, Rednex Heights, Near Pharma Square,<br/>
                   Ahmedabad, Gujarat - 380001
                 </p>
               </div>
            </div>
          </div>

          {/* 3. Apply Coupon */}
          <div style={{ backgroundColor: 'white', borderRadius: '1rem', padding: '1.5rem', border: '1px solid #e2e8f0' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: THEME.primary, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Tag size={20} /> Apply Coupon
            </h2>
            <div style={{ display: 'flex', gap: '1rem', flexDirection: isMobile ? 'column' : 'row' }}>
              <input 
                type="text" 
                placeholder="Enter Coupon Code" 
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                style={{ 
                  flex: 1, 
                  padding: '0.75rem', 
                  borderRadius: '0.5rem', 
                  border: '1px solid #cbd5e1', 
                  outline: 'none',
                  fontFamily: 'inherit'
                }} 
              />
              <button style={{ 
                backgroundColor: 'transparent', 
                border: `1px solid ${THEME.primary}`, 
                color: THEME.primary, 
                fontWeight: '600', 
                padding: '0 1.5rem', 
                borderRadius: '0.5rem', 
                cursor: 'pointer' 
              }}>
                Apply
              </button>
            </div>
          </div>

          {/* 4. Payment Options */}
          <div style={{ backgroundColor: 'white', borderRadius: '1rem', padding: '1.5rem', border: '1px solid #e2e8f0' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: THEME.primary, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CreditCard size={20} /> Payment Option
            </h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {['UPI', 'Credit / Debit Card', 'Net Banking', 'Cash on Delivery'].map((method, idx) => {
                 const id = method.toLowerCase().replace(/\s/g, '');
                 return (
                   <label key={id} style={{ 
                     display: 'flex', 
                     alignItems: 'center', 
                     gap: '1rem', 
                     padding: '1rem', 
                     borderRadius: '0.75rem', 
                     border: selectedPayment === id ? `1px solid ${THEME.primary}` : '1px solid #e2e8f0',
                     backgroundColor: selectedPayment === id ? '#f0fdf4' : 'white',
                     cursor: 'pointer',
                     transition: 'all 0.2s'
                   }}>
                     <input 
                       type="radio" 
                       name="payment" 
                       value={id} 
                       checked={selectedPayment === id}
                       onChange={() => setSelectedPayment(id)}
                       style={{ accentColor: THEME.primary, width: '1.2rem', height: '1.2rem' }}
                     />
                     <span style={{ fontWeight: '500', color: '#334155' }}>{method}</span>
                   </label>
                 )
              })}
            </div>
          </div>

        </div>

        {/* --- RIGHT SIDE: Bill Summary --- */}
        <div style={{ 
          flex: 1, 
          minWidth: isMobile ? '100%' : '300px',
          backgroundColor: 'white', 
          borderRadius: '1rem', 
          padding: isMobile ? '1.5rem' : '2rem',
          border: '1px solid #e2e8f0',
          position: isMobile ? 'static' : 'sticky', 
          top: isMobile ? 'auto' : '6rem',
          height: 'fit-content',
          marginTop: isMobile ? '1.5rem' : 0
        }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#334155', marginBottom: '1.5rem' }}>Bill Summary</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#64748b' }}>
              <span>Item Total</span>
              <span>₹{itemTotal.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#64748b' }}>
              <span>Delivery Fee</span>
              <span>{deliveryFee === 0 ? <span style={{color: '#16a34a'}}>FREE</span> : `₹${deliveryFee}`}</span>
            </div>
             <div style={{ display: 'flex', justifyContent: 'space-between', color: '#16a34a' }}>
              <span>Discount</span>
              <span>- ₹{discount}</span>
            </div>
            <div style={{ height: '1px', backgroundColor: '#e2e8f0', margin: '0.5rem 0' }}></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#0f172a', fontWeight: '700', fontSize: '1.1rem' }}>
              <span>To Pay</span>
              <span>₹{grandTotal.toFixed(2)}</span>
            </div>
          </div>

          {/* Trust Badge */}
          <div style={{ 
            backgroundColor: '#f1f5f9', 
            padding: '0.75rem', 
            borderRadius: '0.5rem', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.75rem',
            marginBottom: '1.5rem',
            fontSize: '0.85rem',
            color: '#475569'
          }}>
            <ShieldCheck size={20} color={THEME.primary} />
            <span>Safe and Secure Payments. 100% Authentic Products.</span>
          </div>
          
          <button 
            onClick={handlePlaceOrder}
            className="btn-animate"
            style={{ 
              width: '100%',
              backgroundColor: THEME.primary, 
              color: 'white', 
              padding: '1rem', 
              borderRadius: '9999px', 
              border: 'none', 
              fontWeight: '600', 
              fontSize: '1.1rem',
              cursor: 'pointer',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}
          >
            Use this Payment Method
          </button>

        </div>

      </div>
    </div>
  );
};

export default Checkout;