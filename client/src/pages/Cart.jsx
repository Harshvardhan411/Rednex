import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import { Trash2, Plus, Minus } from 'lucide-react';
import { THEME } from '../theme';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity } = useCart();
  const navigate = useNavigate(); // Initialize hook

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

  // Calculate Total Price
  const totalAmount = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);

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
        
        {/* --- LEFT SIDE: Cart Items --- */}
        <div style={{ 
          flex: 2, 
          minWidth: '300px',
          backgroundColor: 'white', 
          borderRadius: '1rem', 
          padding: '2rem',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)'
        }}>
          
          {/* Header */}
          <h2 style={{ 
            fontSize: '1.5rem', 
            fontWeight: '700', 
            color: THEME.primary, 
            marginBottom: '2rem',
            paddingBottom: '1rem',
            borderBottom: '1px solid #e2e8f0'
          }}>
            {totalItems} {totalItems === 1 ? 'Item' : 'Items'} in your Cart
          </h2>

          {/* Empty Cart State */}
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 0', color: '#94a3b8' }}>
              <div style={{ marginBottom: '1.5rem' }}>
                <img src="https://assets.pharmeasy.in/web-assets/images/emptyCart.png" alt="Empty Cart" style={{ width: '150px', opacity: 0.7 }} />
              </div>
              <p style={{ fontSize: '1.1rem' }}>Your medicine/healthcare cart is empty!</p>
            </div>
          ) : (
            // Cart Item List
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {cart.map(item => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    flexDirection: isMobile ? 'column' : 'row',
                    alignItems: isMobile ? 'flex-start' : 'center',
                    gap: '1.5rem',
                    paddingBottom: '1.5rem',
                    borderBottom: '1px solid #e2e8f0',
                  }}
                >
                  {/* Image */}
                  <div style={{ width: '100px', height: '80px', flexShrink: 0 }}>
                    <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '0.75rem', border: '1px solid #e2e8f0' }} />
                  </div>
                  
                  {/* Details */}
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: '600', color: THEME.primary, marginBottom: '0.5rem' }}>{item.name}</h3>
                    <p style={{ fontSize: '1.1rem', fontWeight: '700', color: THEME.primary }}>₹{item.price}</p>
                  </div>

                  {/* Quantity & Remove */}
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: isMobile ? 'flex-start' : 'center',
                      gap: '0.75rem',
                      width: isMobile ? '100%' : 'auto',
                    }}
                  >
                    {/* Quantity Controls */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '9999px', padding: '0.25rem' }}>
                      <button onClick={() => updateQuantity(item.id, item.qty - 1)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', padding: '4px', color: THEME.primary }}><Minus size={16} /></button>
                      <span style={{ fontWeight: '600', color: THEME.primary, minWidth: '24px', textAlign: 'center' }}>{item.qty}</span>
                      <button onClick={() => updateQuantity(item.id, item.qty + 1)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', padding: '4px', color: THEME.primary }}><Plus size={16} /></button>
                    </div>
                    {/* Remove Button */}
                    <button onClick={() => removeFromCart(item.id)} style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', border: 'none', background: 'transparent', cursor: 'pointer', color: '#ef4444', fontSize: '0.9rem', fontWeight: '500' }}>
                      <Trash2 size={16} /> Remove
                    </button>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>


        {/* --- RIGHT SIDE: Cart Summary --- */}
        <div style={{ 
          flex: 1, 
          minWidth: '280px',
          backgroundColor: 'white', 
          borderRadius: '1rem', 
          padding: isMobile ? '1.5rem' : '2rem',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
          position: isMobile ? 'static' : 'sticky', 
          top: isMobile ? 'auto' : '7rem',
          marginTop: isMobile ? '1.5rem' : 0
        }}>
          <h2 style={{ 
            fontSize: '1.5rem', 
            fontWeight: '700', 
            color: THEME.primary, 
            marginBottom: '1.5rem' 
          }}>
            Cart Total: ₹{totalAmount.toFixed(2)}
          </h2>
          
          <button 
            className="btn-animate"
            disabled={cart.length === 0}
            onClick={() => navigate('/checkout')} // Redirect to Checkout
            style={{ 
              width: '100%',
              backgroundColor: cart.length === 0 ? '#cbd5e1' : THEME.primary, 
              color: 'white', 
              padding: '1rem', 
              borderRadius: '9999px', 
              border: 'none', 
              fontWeight: '600', 
              fontSize: '1.1rem',
              cursor: cart.length === 0 ? 'not-allowed' : 'pointer',
              boxShadow: cart.length === 0 ? 'none' : '0 4px 6px rgba(0,0,0,0.1)'
            }}
          >
            Proceed to Checkout
          </button>
        </div>

      </div>
    </div>
  );
};

export default Cart;