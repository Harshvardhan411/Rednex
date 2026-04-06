import React, { useState, useEffect, useCallback } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { MapPin, Tag, CreditCard, User, ShieldCheck, Plus } from 'lucide-react';
import { THEME } from '../theme';

const Checkout = () => {
  // FIX: Replaced clearCart with fetchCart so we can fetch the newly generated cart
  const { cart, fetchCart } = useCart(); 
  const { userId } = useAuth();
  const navigate = useNavigate(); 

  const [coupon, setCoupon] = useState('');
  const [selectedPayment, setSelectedPayment] = useState('cashondelivery');
  
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [isLoadingAddress, setIsLoadingAddress] = useState(true);
  const [showAddressList, setShowAddressList] = useState(false);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false,
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const fetchAddresses = useCallback(async () => {
    if (!userId) return;
    setIsLoadingAddress(true);
    try {
      const response = await fetch(`http://localhost:3000/api/addresses?userId=${userId}`);
      if (response.ok) {
        const data = await response.json();
        const fetchedAddresses = data.addresses || [];
        setAddresses(fetchedAddresses);
        if (fetchedAddresses.length > 0) {
          setSelectedAddress(fetchedAddresses[0]);
        }
      }
    } catch (error) {
      console.error('Error fetching addresses:', error);
    } finally {
      setIsLoadingAddress(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchAddresses();
  }, [fetchAddresses]);

  // Prevent accessing checkout if cart is empty
  useEffect(() => {
    if (cart.length === 0 && !isPlacingOrder) {
      navigate('/cart');
    }
  }, [cart, navigate, isPlacingOrder]);

  const itemTotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const deliveryFee = 0;
  const discount = 0; 
  const grandTotal = itemTotal + deliveryFee - discount;

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      alert("Please select a delivery address before placing the order.");
      return;
    }

    if (selectedPayment !== 'cashondelivery') {
      alert("Online payments are not yet integrated. Please select Cash on Delivery.");
      return;
    }
    
    setIsPlacingOrder(true);
    console.log(selectedAddress.id);

    // 1. Place the order
    const orderData = {
      userId: userId,
      addressId: selectedAddress.id || selectedAddress.aid, 
      paymentMethod: selectedPayment,
      itemTotal: itemTotal,
      deliveryFee: deliveryFee,
      discount: discount,
      totalAmount: grandTotal
    };

    try {
      const response = await fetch('http://localhost:3000/api/orders/place', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });

      if (response.ok) {
        const data = await response.json();
        
        // 2. Generate a new, highly unique Cart ID
        const newCartId = Math.floor(Math.random() * 1000000); ;

        // 3. Tell the Flask Backend to assign this new cart ID to the user
        await fetch('http://localhost:3000/api/cart/assign-new', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            userId: userId, 
            newCartId: newCartId 
          })
        });

        // 4. Update localStorage if your app relies on it for the Cart context
        localStorage.setItem('cartId', newCartId);

        // 5. Fetch the new empty cart from the backend to refresh the context state automatically
        if (fetchCart) await fetchCart(); 

        alert(`Order placed successfully! Order ID: ${data.orderId || 'Confirmed'}`);
        navigate('/my-orders'); 
      } else {
        alert("Failed to place order. Please try again.");
      }
    } catch (error) {
      console.error("Error placing order:", error);
      alert("Network error while placing the order.");
    } finally {
      setIsPlacingOrder(false);
    }
  };

  return (
    <div style={{ padding: isMobile ? '1.5rem 1rem 3rem 1rem' : '2rem 2rem 4rem 2rem', minHeight: '100vh', backgroundColor: '#f8fafc', fontFamily: "'Plus Jakarta Sans', sans-serif", width: '100%', boxSizing: 'border-box', overflowX: 'hidden' }}>
      <div style={{ maxWidth: isMobile ? '100%' : '1200px', width: '100%', margin: '0 auto', display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: '1.5rem', alignItems: isMobile ? 'stretch' : 'flex-start', flexWrap: isMobile ? 'nowrap' : 'wrap', boxSizing: 'border-box' }}>
        
        {/* LEFT SIDE */}
        <div style={{ flex: 2, minWidth: isMobile ? '100%' : '350px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {isLoadingAddress ? (
            <div style={{ backgroundColor: 'white', borderRadius: '1rem', padding: '1.5rem', border: '1px solid #e2e8f0', color: '#64748b' }}>
              Loading your details...
            </div>
          ) : addresses.length === 0 ? (
            <div style={{ backgroundColor: 'white', borderRadius: '1rem', padding: '2rem', border: '1px dashed #cbd5e1', textAlign: 'center' }}>
              <MapPin size={40} color="#94a3b8" style={{ marginBottom: '1rem' }} />
              <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#334155', marginBottom: '0.5rem' }}>No Address Found</h2>
              <p style={{ color: '#64748b', marginBottom: '1.5rem' }}>Please add a delivery address to proceed with your order.</p>
              <button 
                onClick={() => navigate('/addresses')}
                style={{ backgroundColor: THEME.primary, color: 'white', padding: '0.75rem 1.5rem', borderRadius: '9999px', border: 'none', fontWeight: '600', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
              >
                <Plus size={18} /> Add Address
              </button>
            </div>
          ) : (
            <>
              {/* Delivering To */}
              <div style={{ backgroundColor: 'white', borderRadius: '1rem', padding: '1.5rem', border: '1px solid #e2e8f0' }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: THEME.primary, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <User size={20} /> Delivering to
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', color: '#334155' }}>
                  <span style={{ fontSize: '1.1rem', fontWeight: '600' }}>{selectedAddress?.name}</span>
                  <span style={{ color: '#64748b' }}>+91 {selectedAddress?.phone}</span>
                </div>
              </div>

              {/* Delivery Address */}
              <div style={{ backgroundColor: 'white', borderRadius: '1rem', padding: '1.5rem', border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: THEME.primary, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <MapPin size={20} /> Delivery Address
                  </h2>
                  <button 
                    onClick={() => setShowAddressList(!showAddressList)}
                    style={{ color: THEME.primary, background: 'none', border: 'none', fontWeight: '600', cursor: 'pointer' }}
                  >
                    {showAddressList ? 'Close' : 'Change'}
                  </button>
                </div>
                
                {!showAddressList && selectedAddress && (
                  <div style={{ border: `1px solid ${THEME.primary}`, backgroundColor: '#f0fdf4', borderRadius: '0.75rem', padding: '1rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <input type="radio" checked readOnly style={{ marginTop: '0.25rem', accentColor: THEME.primary }} />
                    <div>
                      <p style={{ margin: 0, color: '#475569', fontSize: '0.95rem', lineHeight: '1.5' }}>
                        {selectedAddress.street}<br/>
                        {selectedAddress.city}, {selectedAddress.state} - {selectedAddress.zip}
                      </p>
                    </div>
                  </div>
                )}

                {showAddressList && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {addresses.map(addr => (
                      <label 
                        key={addr.id} 
                        style={{ 
                          border: selectedAddress?.id === addr.id ? `1px solid ${THEME.primary}` : '1px solid #e2e8f0', 
                          backgroundColor: selectedAddress?.id === addr.id ? '#f0fdf4' : 'white', 
                          borderRadius: '0.75rem', padding: '1rem', display: 'flex', gap: '1rem', alignItems: 'flex-start', cursor: 'pointer', transition: 'all 0.2s'
                        }}
                      >
                        <input 
                          type="radio" 
                          name="delivery_address"
                          checked={selectedAddress?.id === addr.id} 
                          onChange={() => {
                            setSelectedAddress(addr);
                            setShowAddressList(false); 
                          }}
                          style={{ marginTop: '0.25rem', accentColor: THEME.primary }} 
                        />
                        <div>
                          <span style={{ display: 'block', fontWeight: '600', color: '#1e293b', marginBottom: '0.25rem' }}>{addr.name}</span>
                          <p style={{ margin: 0, color: '#475569', fontSize: '0.95rem', lineHeight: '1.5' }}>
                            {addr.street}<br/>
                            {addr.city}, {addr.state} - {addr.zip}
                          </p>
                        </div>
                      </label>
                    ))}
                    <button onClick={() => navigate('/addresses')} style={{ marginTop: '0.5rem', background: 'none', border: 'none', color: THEME.primary, fontWeight: '600', cursor: 'pointer', textAlign: 'left', padding: 0 }}>
                      + Add a new address
                    </button>
                  </div>
                )}
              </div>
            </>
          )}

          {/* Payment Options */}
          <div style={{ backgroundColor: 'white', borderRadius: '1rem', padding: '1.5rem', border: '1px solid #e2e8f0' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: THEME.primary, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CreditCard size={20} /> Payment Option
            </h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {['UPI', 'Credit / Debit Card', 'Net Banking', 'Cash on Delivery'].map((method) => {
                 const id = method.toLowerCase().replace(/\s|\//g, ''); 
                 return (
                   <label key={id} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', borderRadius: '0.75rem', border: selectedPayment === id ? `1px solid ${THEME.primary}` : '1px solid #e2e8f0', backgroundColor: selectedPayment === id ? '#f0fdf4' : 'white', cursor: 'pointer', transition: 'all 0.2s' }}>
                     <input 
                       type="radio" 
                       name="payment" 
                       value={id} 
                       checked={selectedPayment === id}
                       onChange={() => setSelectedPayment(id)}
                       style={{ accentColor: THEME.primary, width: '1.2rem', height: '1.2rem' }}
                     />
                     <span style={{ fontWeight: '500', color: '#334155' }}>
                       {method} {id !== 'cashondelivery' && <span style={{ color: '#ef4444', fontSize: '0.8rem', marginLeft: '0.5rem' }}>(Coming Soon)</span>}
                     </span>
                   </label>
                 )
              })}
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: Bill Summary */}
        <div style={{ flex: 1, minWidth: isMobile ? '100%' : '300px', backgroundColor: 'white', borderRadius: '1rem', padding: isMobile ? '1.5rem' : '2rem', border: '1px solid #e2e8f0', position: isMobile ? 'static' : 'sticky', top: isMobile ? 'auto' : '6rem', height: 'fit-content', marginTop: isMobile ? '1.5rem' : 0 }}>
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
            <div style={{ height: '1px', backgroundColor: '#e2e8f0', margin: '0.5rem 0' }}></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#0f172a', fontWeight: '700', fontSize: '1.1rem' }}>
              <span>To Pay</span>
              <span>₹{grandTotal.toFixed(2)}</span>
            </div>
          </div>

          <button 
            onClick={handlePlaceOrder}
            disabled={!selectedAddress || isPlacingOrder}
            className="btn-animate"
            style={{ width: '100%', backgroundColor: selectedAddress ? THEME.primary : '#cbd5e1', color: 'white', padding: '1rem', borderRadius: '9999px', border: 'none', fontWeight: '600', fontSize: '1.1rem', cursor: selectedAddress && !isPlacingOrder ? 'pointer' : 'not-allowed', boxShadow: selectedAddress ? '0 4px 6px rgba(0,0,0,0.1)' : 'none' }}
          >
            {isPlacingOrder ? 'Processing...' : (selectedPayment === 'cashondelivery' ? 'Place Order (COD)' : 'Select COD to Continue')}
          </button>
        </div>

      </div>
    </div>
  );
};

export default Checkout;