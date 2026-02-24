import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { medicines } from '../data/medicines';
import { useCart } from '../context/CartContext';
import { ShoppingCart, ArrowLeft, ChevronDown, Plus, Minus } from 'lucide-react';

const MedicineDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cart, addToCart, updateQuantity, removeFromCart } = useCart();
  
  // State for Dropdown
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const medicine = medicines.find((m) => m.id === parseInt(id));

  // Get current quantity in cart
  const quantityInCart = cart.find(i => i.id === parseInt(id))?.qty || 0;

  // Handle clicking outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!medicine) {
    return <div style={{ padding: '4rem', textAlign: 'center' }}>Medicine not found</div>;
  }

  // --- Handlers ---
  const handleQuantitySelect = (qty) => {
    addToCart(medicine, qty);
    setIsDropdownOpen(false);
  };

  const handleIncrement = () => {
    addToCart(medicine, 1);
  };

  const handleDecrement = () => {
    if (quantityInCart > 1) {
      updateQuantity(medicine.id, quantityInCart - 1);
    } else {
      removeFromCart(medicine.id);
    }
  };

  return (
    <div style={{ 
      padding: '2rem clamp(1.25rem, 4vw, 2rem)', 
      minHeight: '100vh', 
      backgroundColor: 'white',
      fontFamily: "'Plus Jakarta Sans', sans-serif"
    }}>
      
      {/* Include Scrollbar Styles for Dropdown */}
      <style>{`
        .qty-dropdown::-webkit-scrollbar {
          width: 4px;
        }
        .qty-dropdown::-webkit-scrollbar-thumb {
          background-color: #cbd5e1;
          border-radius: 4px;
        }
      `}</style>

      {/* Back Button */}
      <button 
        onClick={() => navigate(-1)} 
        style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '0.5rem', 
          background: 'none', 
          border: 'none', 
          fontSize: '1rem', 
          cursor: 'pointer', 
          marginBottom: '2rem',
          color: '#64748b'
        }}
      >
        <ArrowLeft size={20} /> Back to Medicines
      </button>

      {/* Content Container */}
      <div style={{ 
        maxWidth: '1000px', 
        margin: '0 auto', 
        display: 'flex', 
        flexWrap: 'wrap', 
        gap: '2.5rem', 
        alignItems: 'start' 
      }}>
        
        {/* Left: Image */}
        <div style={{ flex: '1 1 400px' }}>
          <img 
            src={medicine.image} 
            alt={medicine.name} 
            onError={(e) => { e.target.onerror = null; e.target.src = 'https://via.placeholder.com/600x400?text=No+Image'; }}
            style={{ 
              width: '100%', 
              borderRadius: '2rem', 
              boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
              objectFit: 'cover'
            }} 
          />
        </div>

        {/* Right: Info */}
        <div style={{ flex: '1 1 400px' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: 'bold', color: 'rgb(11, 43, 38)', marginBottom: '1rem', lineHeight: 1.1 }}>
            {medicine.name}
          </h1>
          
          <h2 style={{ fontSize: '2rem', color: 'rgb(11, 43, 38)', fontWeight: '700', marginBottom: '1.5rem' }}>
            ₹{medicine.price}
          </h2>

          <div style={{ height: '1px', backgroundColor: '#e2e8f0', width: '100%', marginBottom: '1.5rem' }}></div>

          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#475569', marginBottom: '2.5rem' }}>
            {medicine.description}
          </p>

          {/* --- ACTION BUTTON AREA --- */}
          <div style={{ width: 'fit-content', minWidth: '200px' }}>
            
            {quantityInCart === 0 ? (
              // 1. ADD TO CART BUTTON (with Dropdown)
              <div style={{ position: 'relative' }}>
                <button 
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="btn-animate"
                  style={{ 
                    backgroundColor: 'rgb(11, 43, 38)', 
                    color: 'white', 
                    padding: '1rem 2rem', // Matches visual weight of Detail page
                    borderRadius: '9999px', 
                    border: 'none', 
                    fontWeight: '600', 
                    cursor: 'pointer', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    gap: '0.75rem', 
                    fontSize: '1.1rem', 
                    boxShadow: '0 10px 20px rgba(11, 43, 38, 0.2)',
                    width: '100%'
                  }}
                >
                  <ShoppingCart size={20} />
                  Add to Cart
                  <ChevronDown size={18} style={{ opacity: 0.8 }} />
                </button>

                {/* DROPDOWN LIST */}
                {isDropdownOpen && (
                  <div 
                    ref={dropdownRef}
                    className="qty-dropdown"
                    style={{
                      position: 'absolute',
                      top: '115%', 
                      left: 0,
                      width: '100%',
                      maxHeight: '200px',
                      overflowY: 'auto',
                      backgroundColor: 'white',
                      borderRadius: '12px',
                      boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
                      border: '1px solid #e2e8f0',
                      zIndex: 50
                    }}
                  >
                    {[...Array(10)].map((_, i) => {
                      const num = i + 1;
                      return (
                        <div 
                          key={num}
                          onClick={() => handleQuantitySelect(num)}
                          style={{
                            padding: '0.75rem 0',
                            cursor: 'pointer',
                            fontSize: '1rem',
                            fontWeight: '500',
                            color: '#334155',
                            borderBottom: i < 9 ? '1px solid #f1f5f9' : 'none',
                            textAlign: 'center',
                            transition: 'background 0.2s'
                          }}
                          onMouseEnter={(e) => e.target.style.backgroundColor = '#f1f5f9'}
                          onMouseLeave={(e) => e.target.style.backgroundColor = 'white'}
                        >
                          {num}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              // 2. QUANTITY CONTROLS (+ / -)
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between', 
                backgroundColor: 'white', 
                border: '2px solid #166534', // Slightly thicker border for detail page
                borderRadius: '9999px', 
                padding: '0.75rem 1.5rem', 
                width: '100%',
                boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
                minWidth: '200px'
              }}>
                <button 
                  onClick={handleDecrement}
                  style={{ 
                    background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: '#166534' 
                  }}
                >
                  <Minus size={24} />
                </button>
                
                <span style={{ fontWeight: '700', fontSize: '1.25rem', color: 'rgb(11, 43, 38)' }}>
                  {quantityInCart}
                </span>
                
                <button 
                  onClick={handleIncrement}
                  style={{ 
                    background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: '#166534' 
                  }}
                >
                  <Plus size={24} />
                </button>
              </div>
            )}
            
          </div>

        </div>
      </div>
    </div>
  );
};

export default MedicineDetail;