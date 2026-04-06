import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { 
  ShoppingCart, ArrowLeft, ChevronDown, Trash2, 
  Building2, Beaker, CheckCircle2, AlertTriangle, Loader 
} from 'lucide-react';

const MedicineDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cart, addToCart, updateQuantity, removeFromCart } = useCart();
  
  // Dynamic State
  const [medicine, setMedicine] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // State for Dropdown
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // --- FETCH MEDICINE FROM FLASK ---
  useEffect(() => {
    const fetchMedicine = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(`http://localhost:3000/api/medicines/${id}`);
        
        if (!response.ok) {
          throw new Error('Medicine not found');
        }
        
        const data = await response.json();
        setMedicine(data.medicine || data); 
      } catch (err) {
        console.error("Error fetching medicine:", err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMedicine();
    window.scrollTo(0, 0); 
  }, [id]);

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

  if (isLoading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', backgroundColor: '#f8fafc', color: '#64748b' }}>
        <Loader size={48} style={{ animation: 'spin 1s linear infinite', marginBottom: '1rem', color: 'rgb(11, 43, 38)' }} />
        <p style={{ fontSize: '1.2rem', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: '500' }}>Loading details...</p>
        <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (error || !medicine) {
    return (
      <div style={{ padding: '4rem', textAlign: 'center', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
        <h2 style={{ color: '#ef4444', marginBottom: '1rem' }}>{error || 'Medicine not found'}</h2>
        <button 
          onClick={() => navigate(-1)} 
          style={{ padding: '0.75rem 1.5rem', backgroundColor: 'rgb(11, 43, 38)', color: 'white', borderRadius: '0.5rem', border: 'none', cursor: 'pointer', fontWeight: '600' }}
        >
          Go Back
        </button>
      </div>
    );
  }

  // Safely check quantity in cart by converting IDs to strings
  const quantityInCart = cart.find(i => String(i.id) === String(id) || String(i.mid) === String(id))?.qty || 0;

  // --- Handlers ---
  const handleQuantitySelect = (qty) => {
    const productToAdd = { ...medicine, id: medicine.id || medicine.mid || id };
    if (quantityInCart === 0) {
      addToCart(productToAdd, qty);
    } else {
      updateQuantity(productToAdd.id, qty);
    }
    setIsDropdownOpen(false);
  };

  const handleRemove = () => {
    const targetId = medicine.id || medicine.mid || id;
    removeFromCart(targetId);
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
        .qty-dropdown::-webkit-scrollbar { width: 4px; }
        .qty-dropdown::-webkit-scrollbar-thumb { background-color: #cbd5e1; border-radius: 4px; }
      `}</style>

      {/* Back Button */}
      <button 
        onClick={() => navigate(-1)} 
        style={{ 
          display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', 
          fontSize: '1rem', cursor: 'pointer', marginBottom: '2rem', color: '#64748b', fontWeight: '600'
        }}
      >
        <ArrowLeft size={20} /> Back
      </button>

      {/* Content Container */}
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
        
        {/* --- TOP SECTION: Image & Main Info --- */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem', alignItems: 'start' }}>
          
          {/* Left: Image */}
          <div style={{ flex: '1 1 400px' }}>
            <div style={{ border: '1px solid #e2e8f0', borderRadius: '2rem', padding: '1rem', backgroundColor: '#f8fafc', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <img 
                src={
                  !medicine.image ? 'https://via.placeholder.com/600x400?text=No+Image' :
                  medicine.image.startsWith('http') || medicine.image.startsWith('/') ? medicine.image :
                  medicine.image.startsWith('data:image') ? medicine.image : 
                  `data:image/jpeg;base64,${medicine.image}`
                }
                alt={medicine.name || 'Medicine Image'} 
                onError={(e) => { 
                  e.target.onerror = null; 
                  e.target.src = 'https://via.placeholder.com/600x400?text=Image+Load+Error'; 
                }}
                style={{ width: '100%', maxWidth: '400px', borderRadius: '1.5rem', objectFit: 'contain', backgroundColor: 'transparent' }} 
              />
            </div>
          </div>

          {/* Right: Info & Cart */}
          <div style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ marginBottom: '1rem' }}>
              <span style={{ display: 'inline-block', backgroundColor: '#dcfce7', color: '#166534', padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.85rem', fontWeight: '700', marginBottom: '1rem' }}>
                {medicine.category || 'Medicine'}
              </span>
              <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 'bold', color: 'rgb(11, 43, 38)', marginBottom: '0.5rem', lineHeight: 1.1 }}>
                {medicine.name}
              </h1>
              <p style={{ color: '#64748b', fontSize: '1.1rem', margin: 0 }}>
                {medicine.packaging || '1 Strip / Bottle'}
              </p>
            </div>
            
            <h2 style={{ fontSize: '2.5rem', color: 'rgb(11, 43, 38)', fontWeight: '800', margin: '1rem 0' }}>
              ₹{medicine.price}
            </h2>

            <div style={{ height: '1px', backgroundColor: '#e2e8f0', width: '100%', margin: '1.5rem 0' }}></div>

            <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#475569', marginBottom: '2.5rem' }}>
              {medicine.description || 'No description available for this product.'}
            </p>

            {/* --- ACTION BUTTON AREA --- */}
            <div style={{ width: '100%', maxWidth: '350px', marginTop: 'auto' }}>
              {quantityInCart === 0 ? (
                // 1. ADD TO CART BUTTON (INITIAL)
                <div style={{ position: 'relative' }}>
                  <button 
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="btn-animate"
                    style={{ 
                      backgroundColor: 'rgb(11, 43, 38)', color: 'white', padding: '1.1rem 2rem', 
                      borderRadius: '9999px', border: 'none', fontWeight: '700', cursor: 'pointer', 
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', 
                      fontSize: '1.1rem', boxShadow: '0 10px 20px rgba(11, 43, 38, 0.2)', width: '100%'
                    }}
                  >
                    <ShoppingCart size={22} /> Add to Cart
                    <ChevronDown size={20} style={{ opacity: 0.8, marginLeft: 'auto', transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }} />
                  </button>

                  {isDropdownOpen && (
                    <div 
                      ref={dropdownRef}
                      className="qty-dropdown"
                      style={{ position: 'absolute', top: 'calc(100% + 8px)', left: 0, width: '100%', maxHeight: '200px', overflowY: 'auto', backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)', border: '1px solid #e2e8f0', zIndex: 50 }}
                    >
                      {[...Array(20)].map((_, i) => {
                        const num = i + 1;
                        return (
                          <div 
                            key={num}
                            onClick={() => handleQuantitySelect(num)}
                            style={{ padding: '0.85rem 0', cursor: 'pointer', fontSize: '1.1rem', fontWeight: '600', color: '#334155', borderBottom: i < 19 ? '1px solid #f1f5f9' : 'none', textAlign: 'center', transition: 'background 0.2s' }}
                            onMouseEnter={(e) => { e.target.style.backgroundColor = '#f0fdf4'; e.target.style.color = 'rgb(11, 43, 38)'; }}
                            onMouseLeave={(e) => { e.target.style.backgroundColor = 'white'; e.target.style.color = '#334155'; }}
                          >
                            {num}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : (
                // 2. IN CART STATE (CUSTOM DROPDOWN + REMOVE)
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', width: '100%' }}>
                  
                  {/* Custom Large Qty Dropdown */}
                  <div style={{ position: 'relative', flex: 1 }}>
                    <button 
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                      style={{ 
                        backgroundColor: '#f0fdf4', color: 'rgb(11, 43, 38)', padding: '1.1rem 1.5rem', 
                        borderRadius: '9999px', border: '2px solid #166534', fontWeight: '700', cursor: 'pointer', 
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', 
                        fontSize: '1.1rem', width: '100%', outline: 'none'
                      }}
                    >
                      <span style={{ color: '#166534', fontWeight: '600' }}>Qty:</span>
                      <span style={{ fontSize: '1.25rem' }}>{quantityInCart}</span>
                      <ChevronDown size={20} style={{ color: '#166534', transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }} />
                    </button>

                    {isDropdownOpen && (
                      <div 
                        ref={dropdownRef}
                        className="qty-dropdown"
                        style={{ position: 'absolute', top: 'calc(100% + 8px)', left: 0, width: '100%', maxHeight: '200px', overflowY: 'auto', backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)', border: '1px solid #e2e8f0', zIndex: 50 }}
                      >
                        {[...Array(20)].map((_, i) => {
                          const num = i + 1;
                          const isSelected = num === quantityInCart;
                          return (
                            <div 
                              key={num}
                              onClick={() => handleQuantitySelect(num)}
                              style={{ 
                                padding: '0.85rem 0', cursor: 'pointer', fontSize: '1.1rem', 
                                fontWeight: isSelected ? '700' : '600', 
                                color: isSelected ? 'rgb(11, 43, 38)' : '#334155', 
                                backgroundColor: isSelected ? '#dcfce7' : 'transparent',
                                borderBottom: i < 19 ? '1px solid #f1f5f9' : 'none', 
                                textAlign: 'center', transition: 'background 0.2s' 
                              }}
                              onMouseEnter={(e) => { if(!isSelected) { e.target.style.backgroundColor = '#f0fdf4'; e.target.style.color = 'rgb(11, 43, 38)'; } }}
                              onMouseLeave={(e) => { if(!isSelected) { e.target.style.backgroundColor = 'transparent'; e.target.style.color = '#334155'; } }}
                            >
                              {num}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Remove Button */}
                  <button 
                    onClick={handleRemove}
                    style={{ 
                      backgroundColor: '#fef2f2', border: '1px solid #fecaca', color: '#ef4444', 
                      width: '54px', height: '54px', borderRadius: '50%', cursor: 'pointer', 
                      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                      transition: 'background-color 0.2s ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#fee2e2'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#fef2f2'}
                    title="Remove from Cart"
                  >
                    <Trash2 size={24} />
                  </button>

                </div>
              )}
            </div>
          </div>
        </div>

        {/* --- BOTTOM SECTION: Detailed Medical Info --- */}
        <div style={{ marginTop: '2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          
          {/* Info Card 1 */}
          <div style={{ backgroundColor: '#f8fafc', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', color: 'rgb(11, 43, 38)' }}>
              <Building2 size={24} />
              <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '700' }}>Manufacturer</h3>
            </div>
            <p style={{ margin: 0, color: '#475569', lineHeight: '1.6' }}>
              {medicine.manufacturer || 'Standard Pharmaceuticals Ltd.'}
            </p>
          </div>

          {/* Info Card 2 */}
          <div style={{ backgroundColor: '#f8fafc', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', color: 'rgb(11, 43, 38)' }}>
              <Beaker size={24} />
              <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '700' }}>Composition</h3>
            </div>
            <p style={{ margin: 0, color: '#475569', lineHeight: '1.6' }}>
              {medicine.composition || 'Information on active ingredients is currently unavailable.'}
            </p>
          </div>

          {/* Info Card 3 */}
          <div style={{ backgroundColor: '#f8fafc', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', color: '#16a34a' }}>
              <CheckCircle2 size={24} />
              <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '700', color: 'rgb(11, 43, 38)' }}>Usage Directions</h3>
            </div>
            <p style={{ margin: 0, color: '#475569', lineHeight: '1.6' }}>
              {medicine.usage || 'Use as directed by your physician. Do not exceed the recommended dosage.'}
            </p>
          </div>

          {/* Info Card 4 */}
          <div style={{ backgroundColor: '#fff1f2', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #fecdd3' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', color: '#e11d48' }}>
              <AlertTriangle size={24} />
              <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '700' }}>Safety & Side Effects</h3>
            </div>
            <p style={{ margin: 0, color: '#be123c', lineHeight: '1.6', fontSize: '0.95rem' }}>
              {medicine.sideEffects || 'May cause mild nausea or dizziness. Consult a doctor if symptoms persist or you are pregnant/nursing.'}
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default MedicineDetail;