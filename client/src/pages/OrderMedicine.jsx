import React, { useState, useEffect, useRef } from 'react';
import { useCart } from '../context/CartContext';
import { Search, ShoppingCart, ChevronDown, SearchX, Trash2, CheckCircle } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { medicines, capsules, syrups, tablets } from '../data/medicines';
import { THEME } from '../theme';

const OrderMedicine = () => {
  const { cart, addToCart, updateQuantity, removeFromCart, fetchCart } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeDropdownId, setActiveDropdownId] = useState(null);
  const [toast, setToast] = useState({ show: false, message: '' });
  
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (fetchCart) {
      fetchCart();
    }
  }, [fetchCart]);

  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const type = searchParams.get('type') || 'all';
    setActiveCategory(type.toLowerCase());
  }, [location.search]);

  const typeFilter = activeCategory === 'capsules' ? capsules :
                     activeCategory === 'tablets' ? tablets :
                     activeCategory === 'syrups' ? syrups :
                     medicines; 

  const filteredMedicines = typeFilter.filter(med =>
    med.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getCartQuantity = (id) => {
    if (!Array.isArray(cart)) return 0;
    const item = cart.find(
      (cartItem) => 
        String(cartItem.id) === String(id) || 
        String(cartItem.productId) === String(id) ||
        String(cartItem.mid) === String(id) 
    );
    return item ? parseInt(item.qty) : 0;
  };

  const showToastMessage = (message) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: '' }), 3000);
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

  // --- HANDLERS ---
  const handleCategoryClick = (category) => {
    setActiveCategory(category);
    navigate(`/order-medicine${category === 'all' ? '' : `?type=${category}`}`, { replace: true });
  };

  const handleQuantitySelect = async (e, med, qty, computedId) => {
    e.stopPropagation();
    const productToAdd = { ...med, id: computedId, productId: computedId, mid: computedId }; 
    await addToCart(productToAdd, qty); 
    setActiveDropdownId(null); 
    showToastMessage('Added to cart successfully');
  };

  const handleEditQuantity = async (e, computedId, newQty) => {
    e.stopPropagation();
    await updateQuantity(computedId, newQty);
    setActiveDropdownId(null);
    showToastMessage(`Quantity updated to ${newQty}`);
  };

  const toggleDropdown = (e, uniqueId) => {
    e.stopPropagation();
    setActiveDropdownId(activeDropdownId === uniqueId ? null : uniqueId);
  };

  const categories = ['all', 'tablets', 'capsules', 'syrups'];

  return (
    <div style={{ padding: '1rem clamp(1rem, 4vw, 2rem) 4rem', minHeight: '100vh', backgroundColor: 'white', position: 'relative' }}>
      
      <style>{`
        .medicines-grid { max-width: 1400px; margin: 0 auto; display: grid; gap: 2.5rem; grid-template-columns: 1fr; }
        @media (min-width: 1024px) { .medicines-grid { grid-template-columns: repeat(2, 1fr); } }
        
        .medicine-card { 
          background-image: linear-gradient(to right bottom, rgba(218, 241, 206, 0.5), rgb(255, 255, 255)); 
          border-radius: 1.5rem; 
          padding: 2rem; 
          border: 1px solid transparent; 
          font-family: 'Plus Jakarta Sans', sans-serif; 
          transition: all 300ms cubic-bezier(0.4, 0, 0.2, 1); 
          display: flex; 
          flex-direction: column; 
          align-items: flex-start; 
          justifyContent: space-between; 
          gap: 1.5rem; 
          cursor: pointer; 
          position: relative; 
        }
        
        .medicine-card:not(.dropdown-active):hover { 
          transform: translateY(-8px); 
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04); 
          border-color: rgba(11, 43, 38, 0.1); 
        }
        
        /* --- Adjustable Image CSS --- */
        .medicine-card-image { 
          width: 100%; 
          max-width: 250px; 
          margin-left: auto; 
          margin-right: auto; 
          background-color: white; 
          padding: 1rem; 
          border-radius: 1rem; 
          box-shadow: 0 8px 16px rgba(0,0,0,0.05); 
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .medicine-card-image img { 
          width: 100%; 
          height: 180px; 
          display: block; 
          object-fit: contain; 
        }
        
        @media (min-width: 768px) { 
          .medicine-card { flex-direction: row; align-items: center; gap: 2.5rem; padding: 2.5rem; } 
          .medicine-card-image { max-width: 200px; } 
          .medicine-card-image img { height: 160px; }
        }

        .filter-btn {
          padding: 0.75rem 1.5rem;
          border-radius: 9999px;
          font-weight: 600;
          font-size: 0.95rem;
          cursor: pointer;
          text-transform: capitalize;
          transition: all 0.2s ease;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }
        .filter-btn.active {
          background-color: #0b2b26;
          color: white;
          border: 1px solid #0b2b26;
          box-shadow: 0 4px 6px rgba(11, 43, 38, 0.2);
        }
        .filter-btn.inactive {
          background-color: white;
          color: #475569;
          border: 1px solid #e2e8f0;
        }
        .filter-btn.inactive:hover {
          background-color: #f8fafc;
          border-color: #cbd5e1;
        }
        
        .qty-dropdown::-webkit-scrollbar, .custom-qty-scroll::-webkit-scrollbar { width: 4px; } 
        .qty-dropdown::-webkit-scrollbar-thumb, .custom-qty-scroll::-webkit-scrollbar-thumb { background-color: #cbd5e1; border-radius: 4px; }
        
        @keyframes slideUpFade { from { opacity: 0; transform: translate(-50%, 20px); } to { opacity: 1; transform: translate(-50%, 0); } }
      `}</style>
      
      <h1 style={{ textAlign: 'center', fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1.5rem', marginTop: '1rem', color: 'rgb(11, 43, 38)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Order Medicine</h1>

      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
        <div style={{ position: 'relative', width: '100%', maxWidth: '600px' }}>
          <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
          <input 
            type="text" 
            placeholder="Search for medicines..." 
            value={searchTerm} 
            onChange={(e) => setSearchTerm(e.target.value)} 
            style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', borderRadius: '9999px', border: '1px solid #e2e8f0', fontSize: '1rem', fontFamily: "'Plus Jakarta Sans', sans-serif", outline: 'none', backgroundColor: 'white', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)', boxSizing: 'border-box' }} 
          />
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategoryClick(cat)}
            className={`filter-btn ${activeCategory === cat ? 'active' : 'inactive'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="medicines-grid">
        {filteredMedicines.length === 0 ? (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem 2rem', color: '#64748b', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            <SearchX size={48} color="#94a3b8" />
            <h3 style={{ fontSize: '1.5rem', color: '#334155', margin: 0 }}>No matches found</h3>
          </div>
        ) : (
          filteredMedicines.map((med, index) => {
            const uniqueId = String(med.id || med.mid || index); 
            const quantityInCart = getCartQuantity(uniqueId);
            const isDropdownActive = activeDropdownId === uniqueId;
            
            return (
              <div 
                key={uniqueId} 
                className={`medicine-card ${isDropdownActive ? 'dropdown-active' : ''}`} 
                onClick={() => navigate(`/medicine/${uniqueId}`)}
                style={{ zIndex: isDropdownActive ? 999 : 1 }}
              >
                <div style={{ flex: 1, width: '100%' }}>
                  <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: 'rgb(11, 43, 38)', marginBottom: '0.5rem' }}>{med.name}</h2>
                  
                  <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '1.25rem', alignItems: 'flex-start' }}>
                    <h3 style={{ fontSize: '1.5rem', color: 'rgb(11, 43, 38)', fontWeight: '700', margin: 0 }}>₹{med.price}</h3>
                    
                    <div style={{ position: 'relative', width: '100%', maxWidth: '240px' }} ref={isDropdownActive ? dropdownRef : null}>
                      
                      {quantityInCart === 0 ? (
                        <>
                          <button 
                            onClick={(e) => toggleDropdown(e, uniqueId)} 
                            style={{ backgroundColor: 'rgb(11, 43, 38)', color: 'white', padding: '0.875rem 1.5rem', borderRadius: '9999px', border: 'none', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', fontSize: '1rem', width: '100%', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}
                          >
                            <ShoppingCart size={18} /> Add to Cart <ChevronDown size={18} style={{ marginLeft: 'auto', transform: isDropdownActive ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s ease' }} />
                          </button>

                          {isDropdownActive && (
                            <div 
                              className="qty-dropdown" 
                              style={{ position: 'absolute', top: 'calc(100% + 8px)', left: 0, width: '100%', maxHeight: '200px', overflowY: 'auto', backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.2)', border: '1px solid #e2e8f0', zIndex: 9999 }}
                            >
                              {[...Array(20)].map((_, i) => { 
                                const num = i + 1;
                                return (
                                  <div 
                                    key={`qty-${num}`}
                                    onClick={(e) => handleQuantitySelect(e, med, num, uniqueId)} 
                                    style={{ padding: '0.75rem 0', cursor: 'pointer', fontSize: '1rem', fontWeight: '600', color: '#334155', borderBottom: i < 19 ? '1px solid #f1f5f9' : 'none', textAlign: 'center' }}
                                    onMouseEnter={(e) => { e.target.style.backgroundColor = 'rgb(218, 241, 206)'; e.target.style.color = 'rgb(11, 43, 38)'; }}
                                    onMouseLeave={(e) => { e.target.style.backgroundColor = 'white'; e.target.style.color = '#334155'; }}
                                  >
                                    {num}
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </>
                      ) : (
                        
                        <div 
                          onClick={(e) => e.stopPropagation()} 
                          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', width: '100%' }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span style={{ fontWeight: '600', color: '#64748b', fontSize: '0.95rem' }}>Qty:</span>
                            
                            <div style={{ position: 'relative', width: '75px' }}>
                              <button
                                onClick={(e) => toggleDropdown(e, uniqueId)}
                                style={{
                                  display: 'flex', alignItems: 'center', gap: '0.4rem',
                                  padding: '0.4rem 0.75rem', borderRadius: '0.5rem',
                                  border: isDropdownActive ? '2px solid rgb(11, 43, 38)' : '2px solid #e2e8f0',
                                  backgroundColor: isDropdownActive ? '#f8fafc' : 'white',
                                  color: 'rgb(11, 43, 38)', fontWeight: '700', fontSize: '0.95rem',
                                  cursor: 'pointer', outline: 'none', transition: 'all 0.2s',
                                  fontFamily: "'Plus Jakarta Sans', sans-serif", width: '100%', justifyContent: 'space-between'
                                }}
                              >
                                <span>{quantityInCart}</span>
                                <ChevronDown size={14} color="#64748b" style={{ transform: isDropdownActive ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }} />
                              </button>

                              {isDropdownActive && (
                                <div 
                                  className="custom-qty-scroll"
                                  style={{
                                    position: 'absolute', top: 'calc(100% + 4px)', left: 0,
                                    width: '100%', maxHeight: '180px', overflowY: 'auto',
                                    backgroundColor: 'white', borderRadius: '0.5rem',
                                    border: '1px solid #e2e8f0', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                                    zIndex: 50, padding: '0.25rem 0'
                                  }}
                                >
                                  {[...Array(20)].map((_, i) => {
                                    const qtyVal = i + 1;
                                    const isSelected = qtyVal === quantityInCart;
                                    return (
                                      <div
                                        key={qtyVal}
                                        onClick={(e) => handleEditQuantity(e, uniqueId, qtyVal)}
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
                          </div>

                          <button 
                            onClick={(e) => { 
                              e.stopPropagation(); 
                              removeFromCart(uniqueId); 
                              showToastMessage('Removed from cart'); 
                            }} 
                            style={{ 
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              backgroundColor: '#fef2f2', border: '1px solid #fecaca', color: '#ef4444', 
                              padding: '0.55rem', borderRadius: '50%', cursor: 'pointer', transition: 'background-color 0.2s ease'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#fee2e2'}
                            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#fef2f2'}
                            title="Remove from Cart"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      )}

                    </div>
                  </div>
                </div>

                <div className="medicine-card-image">
                  <img 
                    src={
                      !med.image ? 'https://via.placeholder.com/200x200?text=No+Image' :
                      med.image.startsWith('http') || med.image.startsWith('/') ? med.image :
                      med.image.startsWith('data:image') ? med.image : 
                      `data:image/jpeg;base64,${med.image}`
                    }
                    alt={med.name} 
                    onError={(e) => { e.target.onerror = null; e.target.src = 'https://via.placeholder.com/200x200?text=Load+Error'; }} 
                  />
                </div>
              </div>
            );
          })
        )}
      </div>

      {toast.show && (
        <div style={{ 
          position: 'fixed', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', 
          backgroundColor: '#166534', color: 'white', padding: '1rem 2rem', borderRadius: '9999px', 
          fontWeight: '600', fontSize: '1rem', boxShadow: '0 10px 15px rgba(0,0,0,0.1)', 
          zIndex: 99999, animation: 'slideUpFade 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards', 
          display: 'flex', alignItems: 'center', gap: '0.75rem', fontFamily: "'Plus Jakarta Sans', sans-serif" 
        }}>
          <CheckCircle size={18} /> {toast.message}
        </div>
      )}
    </div>
  );
};

export default OrderMedicine;