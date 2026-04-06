import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { Trash2, ChevronDown, CheckCircle } from 'lucide-react';
import { THEME } from '../theme';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity } = useCart();
  const navigate = useNavigate();

  const [toast, setToast] = useState({ show: false, message: '' });
  // NEW: State to track which custom dropdown is currently open
  const [openDropdownId, setOpenDropdownId] = useState(null);

  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false,
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // NEW: Click outside listener to close the custom dropdown
  useEffect(() => {
    const handleClickOutside = () => setOpenDropdownId(null);
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  // Calculate Total Price
  const totalAmount = cart.reduce((acc, item) => acc + (item.price || 0) * (item.qty || 1), 0);
  const totalItems = cart.reduce((acc, item) => acc + (item.qty || 1), 0);
  
  const showToastMessage = (message) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: '' }), 3000);
  };

  const handleQtyChange = async (id, newQty) => {
    await updateQuantity(id, newQty);
    setOpenDropdownId(null); // Close dropdown after selection
    showToastMessage(`Quantity updated to ${newQty}`);
  };

  const handleRemove = async (id) => {
    await removeFromCart(id);
    showToastMessage('Item removed from cart');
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
        position: 'relative'
      }}
    >
      {/* Styles for Toast and Custom Scrollbar */}
      <style>{`
        @keyframes slideUpFade { 
          from { opacity: 0; transform: translate(-50%, 20px); } 
          to { opacity: 1; transform: translate(-50%, 0); } 
        }
        .custom-qty-scroll::-webkit-scrollbar { width: 4px; }
        .custom-qty-scroll::-webkit-scrollbar-thumb { background-color: #cbd5e1; border-radius: 4px; }
      `}</style>

      <div
        style={{
          maxWidth: isMobile ? '100%' : '1200px',
          width: '100%',
          margin: '0 auto',
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          gap: '2rem',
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
          borderRadius: '1.5rem', 
          padding: isMobile ? '1.5rem' : '2rem',
          border: '1px solid #e2e8f0',
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05)'
        }}>
          
          <h2 style={{ 
            fontSize: '1.5rem', fontWeight: '700', color: 'rgb(11, 43, 38)', 
            marginBottom: '2rem', paddingBottom: '1rem', borderBottom: '1px solid #f1f5f9' 
          }}>
            {totalItems} {totalItems === 1 ? 'Item' : 'Items'} in your Cart
          </h2>

          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 0', color: '#64748b' }}>
              <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
                <img src="https://assets.pharmeasy.in/web-assets/images/emptyCart.png" alt="Empty Cart" style={{ width: '150px', opacity: 0.8 }} />
              </div>
              <p style={{ fontSize: '1.2rem', fontWeight: '500' }}>Your medicine cart is empty!</p>
              <button 
                onClick={() => navigate('/order-medicine')}
                style={{
                  marginTop: '1.5rem', padding: '0.75rem 2rem', backgroundColor: 'rgb(11, 43, 38)',
                  color: 'white', border: 'none', borderRadius: '9999px', cursor: 'pointer',
                  fontWeight: '600', fontSize: '1rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}
              >
                Browse Medicines
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {cart.map((item, index) => {
                const itemKey = item.id || item.mid || `cart-item-${index}`;
                const finalItemPrice = (item.price || 0) * (item.qty || 1);
                const isDropdownOpen = openDropdownId === itemKey;

                return (
                  <div
                    key={itemKey}
                    style={{
                      display: 'flex', flexDirection: isMobile ? 'column' : 'row',
                      alignItems: isMobile ? 'flex-start' : 'center', gap: '1.5rem',
                      paddingBottom: '1.5rem', borderBottom: '1px solid #f1f5f9',
                    }}
                  >
                    <div style={{ width: '100px', height: '100px', flexShrink: 0 }}>
                      <img 
                        src={item.image && item.image.startsWith('data:image') ? item.image : `data:image/jpeg;base64,${item.image}`}
                        alt={item.name || 'Medicine'} 
                        onError={(e) => { e.target.onerror = null; e.target.src = 'https://via.placeholder.com/100?text=Medicine'; }}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '1rem', border: '1px solid #e2e8f0' }} 
                      />
                    </div>
                    
                    <div style={{ flex: 1 }}>
                      <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'rgb(11, 43, 38)', marginBottom: '0.25rem', margin: 0 }}>
                        {item.name || 'Unknown Item'}
                      </h3>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginTop: '0.25rem' }}>
                        <p style={{ fontSize: '1.2rem', fontWeight: '700', color: '#166534', margin: 0 }}>
                          ₹{finalItemPrice.toFixed(2)}
                        </p>
                        {item.qty > 1 && (
                           <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '500' }}>
                             (₹{item.price} each)
                           </span>
                        )}
                      </div>
                    </div>

                    <div
                      style={{
                        display: 'flex', flexDirection: 'column', alignItems: isMobile ? 'flex-start' : 'flex-end',
                        gap: '0.75rem', width: isMobile ? '100%' : 'auto',
                      }}
                    >
                      
                      {/* NEW: Custom UI Dropdown */}
                      <div 
                        style={{ position: 'relative' }} 
                        onClick={(e) => e.stopPropagation()} // Prevent document click from immediately closing it
                      >
                        {/* Custom Trigger Button */}
                        <button
                          onClick={() => setOpenDropdownId(isDropdownOpen ? null : itemKey)}
                          style={{
                            display: 'flex', alignItems: 'center', gap: '0.4rem',
                            padding: '0.4rem 0.75rem', borderRadius: '0.5rem',
                            border: isDropdownOpen ? '2px solid rgb(11, 43, 38)' : '2px solid #e2e8f0',
                            backgroundColor: isDropdownOpen ? '#f8fafc' : 'white',
                            color: 'rgb(11, 43, 38)', fontWeight: '700', fontSize: '0.95rem',
                            cursor: 'pointer', outline: 'none', transition: 'all 0.2s',
                            fontFamily: "'Plus Jakarta Sans', sans-serif", width: '85px', justifyContent: 'space-between'
                          }}
                        >
                          <span style={{ color: '#64748b', fontWeight: '600' }}>Qty:</span> 
                          <span>{item.qty || 1}</span>
                          <ChevronDown size={14} color="#64748b" style={{ transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }} />
                        </button>

                        {/* Custom Dropdown Menu */}
                        {isDropdownOpen && (
                          <div 
                            className="custom-qty-scroll"
                            style={{
                              position: 'absolute', top: 'calc(100% + 4px)', right: 0,
                              width: '85px', maxHeight: '180px', overflowY: 'auto',
                              backgroundColor: 'white', borderRadius: '0.5rem',
                              border: '1px solid #e2e8f0', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                              zIndex: 50, padding: '0.25rem 0'
                            }}
                          >
                            {[...Array(20)].map((_, i) => {
                              const qtyVal = i + 1;
                              const isSelected = qtyVal === (item.qty || 1);
                              return (
                                <div
                                  key={qtyVal}
                                  onClick={() => handleQtyChange(item.id, qtyVal)}
                                  style={{
                                    padding: '0.5rem 1rem', cursor: 'pointer', textAlign: 'center',
                                    fontWeight: isSelected ? '700' : '500',
                                    color: isSelected ? 'rgb(11, 43, 38)' : '#475569',
                                    backgroundColor: isSelected ? '#f0fdf4' : 'transparent',
                                    transition: 'background-color 0.1s'
                                  }}
                                  onMouseEnter={(e) => { if(!isSelected) e.currentTarget.style.backgroundColor = '#f8fafc' }}
                                  onMouseLeave={(e) => { if(!isSelected) e.currentTarget.style.backgroundColor = 'transparent' }}
                                >
                                  {qtyVal}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      {/* Remove Button */}
                      <button 
                        onClick={() => handleRemove(item.id)} 
                        style={{ 
                          display: 'flex', alignItems: 'center', gap: '0.4rem', border: 'none', background: 'transparent', 
                          cursor: 'pointer', color: '#ef4444', fontSize: '0.9rem', fontWeight: '600', padding: '0.25rem 0', 
                          transition: 'color 0.2s ease', alignSelf: isMobile ? 'flex-start' : 'flex-end'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.color = '#b91c1c'}
                        onMouseLeave={(e) => e.currentTarget.style.color = '#ef4444'}
                      >
                        <Trash2 size={16} /> Remove
                      </button>
                    </div>

                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* --- RIGHT SIDE: Cart Summary --- */}
        <div style={{ 
          flex: 1, minWidth: '280px', backgroundColor: 'white', borderRadius: '1.5rem', 
          padding: isMobile ? '1.5rem' : '2rem', border: '1px solid #e2e8f0', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05)',
          position: isMobile ? 'static' : 'sticky', top: isMobile ? 'auto' : '2rem', marginTop: isMobile ? '0' : 0 
        }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'rgb(11, 43, 38)', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid #f1f5f9' }}>
            Order Summary
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
            {cart.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '0.5rem', paddingBottom: '1rem', borderBottom: '1px dashed #cbd5e1' }}>
                {cart.map((item, index) => {
                  const itemKey = item.id || item.mid || `summary-${index}`;
                  return (
                    <div key={itemKey} style={{ display: 'flex', justifyContent: 'space-between', color: '#475569', fontSize: '0.95rem' }}>
                      <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '70%' }}>
                        {item.name} <span style={{ color: '#94a3b8', fontSize: '0.85rem', marginLeft: '4px' }}>x {item.qty}</span>
                      </span>
                      <span style={{ fontWeight: '600', color: '#334155' }}>
                        ₹{((item.price || 0) * (item.qty || 1)).toFixed(2)}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#475569', fontSize: '1.1rem' }}>
              <span>Items total</span>
              <span style={{ fontWeight: '600', color: 'rgb(11, 43, 38)' }}>₹{totalAmount.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#475569', fontSize: '1.1rem', paddingBottom: '1.5rem', borderBottom: '1px dashed #cbd5e1' }}>
              <span>Delivery</span>
              <span style={{ fontWeight: '600', color: '#16a34a' }}>Free</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', alignItems: 'center' }}>
              <span style={{ fontSize: '1.2rem', fontWeight: '700', color: 'rgb(11, 43, 38)' }}>Total Amount</span>
              <span style={{ fontSize: '1.5rem', fontWeight: '800', color: 'rgb(11, 43, 38)' }}>₹{totalAmount.toFixed(2)}</span>
            </div>
          </div>
          
          <button 
            className="btn-animate"
            disabled={cart.length === 0}
            onClick={() => navigate('/checkout')}
            style={{ 
              width: '100%', backgroundColor: cart.length === 0 ? '#cbd5e1' : 'rgb(11, 43, 38)', color: 'white', padding: '1.1rem', 
              borderRadius: '9999px', border: 'none', fontWeight: '700', fontSize: '1.1rem', cursor: cart.length === 0 ? 'not-allowed' : 'pointer',
              boxShadow: cart.length === 0 ? 'none' : '0 4px 6px rgba(0,0,0,0.1)', transition: 'all 0.2s ease'
            }}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>

      {toast.show && (
        <div style={{ 
          position: 'fixed', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', backgroundColor: '#166534', 
          color: 'white', padding: '1rem 2rem', borderRadius: '9999px', fontWeight: '600', fontSize: '1rem', 
          boxShadow: '0 10px 15px rgba(0,0,0,0.1)', zIndex: 99999, animation: 'slideUpFade 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards', 
          display: 'flex', alignItems: 'center', gap: '0.75rem', fontFamily: "'Plus Jakarta Sans', sans-serif", whiteSpace: 'nowrap'
        }}>
          <CheckCircle size={20} /> {toast.message}
        </div>
      )}
    </div>
  );
};

export default Cart;