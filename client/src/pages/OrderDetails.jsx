import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Package, Calendar, CreditCard } from 'lucide-react';
import { THEME } from '../theme';
import { useAuth } from '../context/AuthContext';

const OrderDetails = () => {
  const { orderId } = useParams(); // Get the order ID from the URL
  const { userId } = useAuth();
  const navigate = useNavigate();

  const [orderData, setOrderData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false,
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // --- FETCH SPECIFIC ORDER FROM FLASK ---
  const fetchOrderDetails = useCallback(async () => {
    if (!userId || !orderId) return;
    setIsLoading(true);
    
    try {
      // NOTE: You will need to create this route in your Flask backend!
      const response = await fetch(`http://localhost:3000/api/orders/${orderId}?userId=${userId}`);
      
      if (response.ok) {
        const data = await response.json();
        setOrderData(data.order);
      } else {
        console.error("Failed to load order details");
      }
    } catch (error) {
      console.error('Error fetching order details:', error);
    } finally {
      setIsLoading(false);
    }
  }, [userId, orderId]);

  useEffect(() => {
    fetchOrderDetails();
    window.scrollTo(0, 0);
  }, [fetchOrderDetails]);

  if (isLoading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#f8fafc' }}>
        <p style={{ color: '#64748b', fontSize: '1.2rem', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Loading Order Details...</p>
      </div>
    );
  }

  if (!orderData) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', backgroundColor: '#f8fafc', gap: '1rem' }}>
        <Package size={48} color="#94a3b8" />
        <p style={{ color: '#64748b', fontSize: '1.2rem', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Order not found.</p>
        <button onClick={() => navigate('/my-orders')} style={{ color: THEME.primary, background: 'none', border: 'none', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <ArrowLeft size={18} /> Back to My Orders
        </button>
      </div>
    );
  }

  // Fallbacks for data calculations
  const items = orderData.items || [];
  const itemTotal = orderData.itemTotal || items.reduce((acc, item) => acc + ((item.price || 0) * (item.quantity || 1)), 0);
  const deliveryFee = orderData.deliveryFee || 0;
  const discount = orderData.discount || 0;
  const grandTotal = orderData.totalAmount || (itemTotal + deliveryFee - discount);

  const getStatusStyle = (status) => {
    const s = status ? status.toLowerCase() : '';
    switch (s) {
      case 'delivered': return { bg: '#dcfce7', color: '#166534' };
      case 'processing': return { bg: '#ffedd5', color: '#ea580c' };
      case 'shipped': return { bg: '#dbeafe', color: '#1e40af' };
      case 'cancelled': return { bg: '#fee2e2', color: '#991b1b' };
      default: return { bg: '#f1f5f9', color: '#475569' };
    }
  };

  return (
    <div style={{ padding: isMobile ? '1.5rem 1rem 3rem 1rem' : '2rem 2rem 4rem 2rem', minHeight: '100vh', backgroundColor: '#f8fafc', fontFamily: "'Plus Jakarta Sans', sans-serif", width: '100%', boxSizing: 'border-box', overflowX: 'hidden' }}>
      
      <div style={{ maxWidth: isMobile ? '100%' : '1200px', width: '100%', margin: '0 auto', boxSizing: 'border-box' }}>
        
        {/* Back Button & Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
          <button onClick={() => navigate('/my-orders')} style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
            <ArrowLeft size={20} color="#334155" />
          </button>
          <div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#0f172a', margin: 0 }}>Order Details</h1>
            <p style={{ color: '#64748b', margin: '0.25rem 0 0 0', fontSize: '0.95rem' }}>ID: {orderData.id || orderData.orderId || orderId}</p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: '2rem', alignItems: isMobile ? 'stretch' : 'flex-start', flexWrap: isMobile ? 'nowrap' : 'wrap' }}>
          
          {/* --- LEFT SIDE: Ordered Items --- */}
          <div style={{ flex: 2, minWidth: '300px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            {/* Status Banner */}
            <div style={{ backgroundColor: 'white', borderRadius: '1.5rem', padding: '1.5rem', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                 <div style={{ backgroundColor: getStatusStyle(orderData.status).bg, padding: '0.75rem', borderRadius: '50%' }}>
                   <Package size={24} color={getStatusStyle(orderData.status).color} />
                 </div>
                 <div>
                   <p style={{ margin: 0, color: '#64748b', fontSize: '0.9rem', fontWeight: '600' }}>Order Status</p>
                   <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 'bold', color: getStatusStyle(orderData.status).color, textTransform: 'capitalize' }}>
                     {orderData.status || 'Pending'}
                   </h3>
                 </div>
               </div>
               <div style={{ textAlign: 'right', color: '#64748b', fontSize: '0.9rem' }}>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', justifyContent: 'flex-end', marginBottom: '0.25rem' }}><Calendar size={14} /> Placed On</div>
                 <span style={{ fontWeight: '600', color: '#334155' }}>{orderData.date}</span>
               </div>
            </div>

            {/* Item List */}
            <div style={{ backgroundColor: 'white', borderRadius: '1.5rem', padding: isMobile ? '1.5rem' : '2rem', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'rgb(11, 43, 38)', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid #f1f5f9' }}>
                {items.length} {items.length === 1 ? 'Item' : 'Items'} in this Order
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {items.map((item, index) => {
                  const itemKey = item.productId || item.id || `item-${index}`;
                  const finalItemPrice = (item.price || 0) * (item.quantity || 1);

                  return (
                    <div key={itemKey} style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', alignItems: isMobile ? 'flex-start' : 'center', gap: '1.5rem', paddingBottom: '1.5rem', borderBottom: index < items.length - 1 ? '1px solid #f1f5f9' : 'none' }}>
                      
                      {/* Image */}
                      <div style={{ width: '90px', height: '90px', flexShrink: 0 }}>
                        <img 
                          src={item.image && item.image.startsWith('data:image') ? item.image : `data:image/jpeg;base64,${item.image}`}
                          alt={item.name || 'Medicine'} 
                          onError={(e) => { e.target.onerror = null; e.target.src = 'https://via.placeholder.com/90?text=Medicine'; }}
                          style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '0.75rem', border: '1px solid #e2e8f0' }} 
                        />
                      </div>
                      
                      {/* Details */}
                      <div style={{ flex: 1 }}>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'rgb(11, 43, 38)', marginBottom: '0.25rem', margin: 0 }}>
                          {item.name || 'Unknown Item'}
                        </h3>
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginTop: '0.25rem' }}>
                          <p style={{ fontSize: '1.1rem', fontWeight: '700', color: '#166534', margin: 0 }}>
                            ₹{finalItemPrice.toFixed(2)}
                          </p>
                          {item.quantity > 1 && (
                             <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '500' }}>
                               (₹{item.price} each)
                             </span>
                          )}
                        </div>
                      </div>

                      {/* Quantity Label */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: '#f8fafc', padding: '0.5rem 1rem', borderRadius: '0.5rem', border: '1px solid #e2e8f0' }}>
                        <span style={{ fontWeight: '600', color: '#64748b', fontSize: '0.9rem' }}>Qty:</span>
                        <span style={{ fontWeight: '700', color: '#0f172a', fontSize: '1rem' }}>{item.quantity || 1}</span>
                      </div>

                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* --- RIGHT SIDE: Order Summary & Details --- */}
          <div style={{ flex: 1, minWidth: '280px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            {/* Order Summary */}
            <div style={{ backgroundColor: 'white', borderRadius: '1.5rem', padding: isMobile ? '1.5rem' : '2rem', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'rgb(11, 43, 38)', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid #f1f5f9' }}>
                Payment Summary
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#475569', fontSize: '1rem' }}>
                  <span>Items total</span>
                  <span style={{ fontWeight: '600', color: '#334155' }}>₹{itemTotal.toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#475569', fontSize: '1rem' }}>
                  <span>Delivery Fee</span>
                  <span style={{ fontWeight: '600', color: deliveryFee === 0 ? '#16a34a' : '#334155' }}>
                    {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                  </span>
                </div>
                {discount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#16a34a', fontSize: '1rem' }}>
                    <span>Discount</span>
                    <span style={{ fontWeight: '600' }}>- ₹{discount}</span>
                  </div>
                )}
                
                <div style={{ height: '1px', backgroundColor: '#e2e8f0', margin: '0.5rem 0' }}></div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '1.1rem', fontWeight: '700', color: 'rgb(11, 43, 38)' }}>Total Paid</span>
                  <span style={{ fontSize: '1.4rem', fontWeight: '800', color: 'rgb(11, 43, 38)' }}>₹{grandTotal.toFixed(2)}</span>
                </div>
              </div>

              <div style={{ backgroundColor: '#f8fafc', padding: '1rem', borderRadius: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.75rem', border: '1px solid #e2e8f0' }}>
                <CreditCard size={20} color={THEME.primary} />
                <div>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: '#64748b' }}>Payment Method</p>
                  <p style={{ margin: 0, fontWeight: '700', color: '#334155', textTransform: 'capitalize' }}>{orderData.paymentMethod || 'Cash on Delivery'}</p>
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div style={{ backgroundColor: 'white', borderRadius: '1.5rem', padding: isMobile ? '1.5rem' : '2rem', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'rgb(11, 43, 38)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={20} /> Delivery Address
              </h2>
              
              {orderData.address ? (
                <div style={{ color: '#475569', fontSize: '0.95rem', lineHeight: '1.6' }}>
                  <span style={{ display: 'block', fontWeight: '700', color: '#1e293b', marginBottom: '0.25rem', fontSize: '1rem' }}>
                    {orderData.address.name || 'Customer Name'}
                  </span>
                  <p style={{ margin: 0 }}>
                    {orderData.address.street}<br/>
                    {orderData.address.city}, {orderData.address.state} - {orderData.address.zip}
                  </p>
                  <p style={{ margin: '0.5rem 0 0 0', fontWeight: '600', color: '#334155' }}>
                    Phone: +91 {orderData.address.phone}
                  </p>
                </div>
              ) : (
                <p style={{ color: '#64748b', margin: 0, fontSize: '0.95rem' }}>Address details unavailable.</p>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;