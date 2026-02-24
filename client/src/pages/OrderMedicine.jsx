import React, { useState, useEffect, useRef } from 'react';
import { useCart } from '../context/CartContext';
import { Search, ShoppingCart, ChevronDown, Plus, Minus, SearchX } from 'lucide-react'; // Added SearchX
import { useNavigate } from 'react-router-dom';
import { medicines } from '../data/medicines';
import { THEME } from '../theme';

const OrderMedicine = () => {
  const { cart, addToCart, updateQuantity, removeFromCart } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeDropdownId, setActiveDropdownId] = useState(null);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const filteredMedicines = medicines.filter(med =>
    med.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getCartQuantity = (id) => {
    const item = cart.find(i => i.id === id);
    return item ? item.qty : 0;
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setActiveDropdownId(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleQuantitySelect = (e, med, qty) => {
    e.stopPropagation();
    addToCart(med, qty);
    setActiveDropdownId(null);
  };

  const handleIncrement = (e, med) => {
    e.stopPropagation();
    addToCart(med, 1); 
  };

  const handleDecrement = (e, med, currentQty) => {
    e.stopPropagation();
    if (currentQty > 1) {
      updateQuantity(med.id, currentQty - 1);
    } else {
      removeFromCart(med.id);
    }
  };

  const toggleDropdown = (e, id) => {
    e.stopPropagation();
    setActiveDropdownId(activeDropdownId === id ? null : id);
  };

  return (
    <div style={{ 
      padding: '1rem clamp(1rem, 4vw, 2rem) 4rem', 
      minHeight: '100vh', 
      backgroundColor: 'white' 
    }}>
      
      <style>{`
        .medicine-card {
          background-image: linear-gradient(to right bottom, rgba(218, 241, 206, 0.5), rgb(255, 255, 255));
          border-radius: 1.5rem;
          padding: 1.5rem;
          border: 1px solid transparent;
          font-family: 'Plus Jakarta Sans', sans-serif;
          transition: all 300ms cubic-bezier(0.4, 0, 0.2, 1);
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: space-between;
          gap: 1.25rem;
          cursor: pointer;
          position: relative;
        }

        .medicine-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
          border-color: rgba(11, 43, 38, 0.1);
        }

        .medicine-card-image {
          width: 100%;
          max-width: 220px;
          margin-left: auto;
          margin-right: auto;
        }

        .medicine-card-image img {
          width: 100%;
          height: auto;
          display: block;
          border-radius: 1rem;
          background-color: white;
          box-shadow: 0 8px 16px rgba(0,0,0,0.05);
          object-fit: cover;
        }

        @media (min-width: 768px) {
          .medicine-card {
            flex-direction: row;
            align-items: center;
            gap: 1.5rem;
            padding: 2rem;
          }

          .medicine-card-image {
            max-width: 180px;
          }
        }

        .qty-dropdown::-webkit-scrollbar {
          width: 4px;
        }
        .qty-dropdown::-webkit-scrollbar-thumb {
          background-color: #cbd5e1;
          border-radius: 4px;
        }
      `}</style>
      
      <h1 style={{ 
        textAlign: 'center', 
        fontSize: 'clamp(2rem, 4vw, 3rem)', 
        marginBottom: '1.5rem', 
        marginTop: '1rem', 
        color: 'rgb(11, 43, 38)', 
        fontFamily: "'Plus Jakarta Sans', sans-serif"
      }}>
        Order Medicine
      </h1>

      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '4rem' }}>
        <div style={{ position: 'relative', width: '100%', maxWidth: '600px' }}>
          <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
          <input 
            type="text" 
            placeholder="Search for medicines..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '1rem 1rem 1rem 3rem',
              borderRadius: '9999px',
              border: '1px solid #e2e8f0',
              fontSize: '1rem',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              outline: 'none',
              backgroundColor: 'white',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
              boxSizing: 'border-box'
            }}
          />
        </div>
      </div>

      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
        gap: '2rem' 
      }}>
        
        {/* --- NO RESULTS FOUND STATE --- */}
        {filteredMedicines.length === 0 ? (
          <div style={{ 
            gridColumn: '1 / -1', 
            textAlign: 'center', 
            padding: '4rem 2rem', 
            color: '#64748b',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1rem'
          }}>
            <div style={{ backgroundColor: '#f1f5f9', padding: '1.5rem', borderRadius: '50%' }}>
              <SearchX size={48} color="#94a3b8" />
            </div>
            <h3 style={{ fontSize: '1.5rem', color: '#334155', margin: 0 }}>No matches found</h3>
            <p style={{ fontSize: '1.1rem', margin: 0, color: '#64748b' }}>
              We couldn't find any medicines matching "<strong>{searchTerm}</strong>".
            </p>
            <button 
              onClick={() => setSearchTerm('')}
              style={{
                marginTop: '0.5rem',
                padding: '0.75rem 2rem',
                backgroundColor: THEME.primary,
                color: 'white',
                border: 'none',
                borderRadius: '9999px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '1rem',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
              }}
            >
              Clear Search
            </button>
          </div>
        ) : (
          filteredMedicines.map(med => {
            const quantityInCart = getCartQuantity(med.id);
            const isDropdownActive = activeDropdownId === med.id;
            
            return (
              <div 
                key={med.id} 
                className="medicine-card" 
                onClick={() => navigate(`/medicine/${med.id}`)}
                style={{ zIndex: isDropdownActive ? 50 : 1 }} 
              >
                
                <div style={{ flex: 1 }}>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'rgb(11, 43, 38)', marginBottom: '0.5rem' }}>{med.name}</h2>
                  
                  <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
                    <h3 style={{ fontSize: '1.5rem', color: 'rgb(11, 43, 38)', fontWeight: '700', margin: 0 }}>₹{med.price}</h3>
                    
                    <div style={{ position: 'relative', minWidth: '140px' }}>
                      
                      {quantityInCart === 0 ? (
                        <>
                          <button 
                            onClick={(e) => toggleDropdown(e, med.id)}
                            className="btn-animate"
                            style={{ 
                              backgroundColor: 'rgb(11, 43, 38)', 
                              color: 'white', 
                              padding: '0.75rem 1.5rem', 
                              borderRadius: '9999px', 
                              border: 'none', 
                              fontWeight: '600', 
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '0.5rem',
                              fontSize: '0.95rem',
                              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                              width: '100%'
                            }}
                          >
                            <ShoppingCart size={18} />
                            Add to Cart
                            <ChevronDown size={16} style={{ marginLeft: '4px', opacity: 0.8 }} />
                          </button>

                          {isDropdownActive && (
                            <div 
                              ref={dropdownRef}
                              className="qty-dropdown"
                              style={{
                                position: 'absolute',
                                top: '110%', 
                                left: 0,
                                width: '100%',
                                maxHeight: '180px',
                                overflowY: 'auto',
                                backgroundColor: 'white',
                                borderRadius: '12px',
                                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
                                border: '1px solid #e2e8f0',
                                zIndex: 100 
                              }}
                            >
                              {[...Array(10)].map((_, i) => {
                                const num = i + 1;
                                return (
                                  <div 
                                    key={num}
                                    onClick={(e) => handleQuantitySelect(e, med, num)}
                                    style={{
                                      padding: '0.5rem 0',
                                      cursor: 'pointer',
                                      fontSize: '0.95rem',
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
                        </>
                      ) : (
                        <div style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'space-between', 
                          backgroundColor: 'white', 
                          border: '1px solid #166534', 
                          borderRadius: '9999px', 
                          padding: '0.5rem 0.5rem', 
                          width: '100%',
                          boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                        }}>
                          <button 
                            onClick={(e) => handleDecrement(e, med, quantityInCart)}
                            style={{ 
                              background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: '#166534' 
                            }}
                          >
                            <Minus size={18} />
                          </button>
                          
                          <span style={{ fontWeight: '700', fontSize: '1rem', color: 'rgb(11, 43, 38)' }}>
                            {quantityInCart}
                          </span>
                          
                          <button 
                            onClick={(e) => handleIncrement(e, med)}
                            style={{ 
                              background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: '#166534' 
                            }}
                          >
                            <Plus size={18} />
                          </button>
                        </div>
                      )}
                    </div>

                  </div>
                </div>

                <div className="medicine-card-image">
                  <img 
                    src={med.image} 
                    alt={med.name} 
                    onError={(e) => { e.target.onerror = null; e.target.src = 'https://via.placeholder.com/180x150?text=No+Image'; }}
                  />
                </div>

              </div>
            );
          })
        )}
      </div>

    </div>
  );
};

export default OrderMedicine;