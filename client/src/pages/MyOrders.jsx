import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, Calendar, ChevronRight, Filter, ShoppingBag, Search, Loader } from 'lucide-react';
import { useAuth } from '../context/AuthContext'; 
import { THEME } from '../theme';

const MyOrders = () => {
  const { userId } = useAuth(); 
  
  const [orders, setOrders] = useState([]); 
  const [isLoading, setIsLoading] = useState(true); 
  const navigate = useNavigate();
  
  const [filterType, setFilterType] = useState('all'); 
  const [customRange, setCustomRange] = useState({ start: '', end: '' });
  const [activeCustomFilter, setActiveCustomFilter] = useState(null);

  // --- FETCH ORDERS FROM FLASK ---
  const fetchOrders = useCallback(async () => {
    if (!userId) return;
    setIsLoading(true);
    
    try {
      // NOTE: Ensure this port (3000) matches your actual backend or proxy setup!
      const response = await fetch(`http://localhost:3000/api/orders?userId=${userId}`);
      
      if (response.ok) {
        const data = await response.json();
        setOrders(data.orders || []);
      } else {
        console.error("Failed to load orders");
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  // --- HANDLERS ---
  const handleCustomSearch = () => {
    if (customRange.start && customRange.end) {
      setActiveCustomFilter({ ...customRange });
    } else {
      alert("Please select both start and end dates.");
    }
  };

  const getFilteredOrders = () => {
    const today = new Date();
    
    return orders.filter(order => {
      // Safety check in case the date is missing
      if (!order.date) return true; 

      const orderDate = new Date(order.date);
      
      if (filterType === '30days') {
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(today.getDate() - 30);
        return orderDate >= thirtyDaysAgo;
      }
      
      if (filterType === '3months') {
        const threeMonthsAgo = new Date();
        threeMonthsAgo.setMonth(today.getMonth() - 3);
        return orderDate >= threeMonthsAgo;
      }
      
      if (filterType === 'custom' && activeCustomFilter) {
        const start = new Date(activeCustomFilter.start);
        const end = new Date(activeCustomFilter.end);
        end.setHours(23, 59, 59, 999);
        return orderDate >= start && orderDate <= end;
      }

      return true; 
    });
  };

  const filteredOrders = getFilteredOrders();

  const getStatusColor = (status) => {
    const s = status ? status.toLowerCase() : '';
    switch (s) {
      case 'delivered': return '#16a34a';
      case 'processing': return '#ea580c';
      case 'placed': return '#eab308';
      case 'cancelled': return '#dc2626';
      default: return '#64748b';
    }
  };

  return (
    <div style={{ 
      padding: '3rem clamp(1.25rem, 4vw, 2rem)', 
      minHeight: '100vh', 
      backgroundColor: '#f8fafc', 
      fontFamily: "'Plus Jakarta Sans', sans-serif" 
    }}>
      
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
          <ShoppingBag size={32} color={THEME.primary} />
          <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#0f172a', margin: 0 }}>My Orders</h1>
        </div>

        {/* Filter Section */}
        <div style={{ 
          backgroundColor: 'white', 
          padding: '1.5rem', 
          borderRadius: '1rem', 
          boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
          marginBottom: '2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', fontWeight: '600' }}>
            <Filter size={20} /> Filter By Period:
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
            {['all', '30days', '3months', 'custom'].map(type => (
              <button 
                key={type}
                onClick={() => {
                  setFilterType(type);
                  if (type !== 'custom') setActiveCustomFilter(null);
                }} 
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '9999px',
                  border: filterType === type ? `1px solid ${THEME.primary}` : '1px solid #e2e8f0',
                  backgroundColor: filterType === type ? '#f0fdf4' : 'white',
                  color: filterType === type ? THEME.primary : '#64748b',
                  fontWeight: '600',
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  textTransform: type === 'all' ? 'capitalize' : 'none'
                }}
              >
                {type === 'all' ? 'All Orders' : type === '30days' ? 'Past 30 Days' : type === '3months' ? 'Past 3 Months' : 'Specific Period'}
              </button>
            ))}

            {/* Custom Date Inputs & Search Button */}
            {filterType === 'custom' && (
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.5rem', 
                marginLeft: 'auto', 
                backgroundColor: '#f8fafc', 
                padding: '0.5rem', 
                borderRadius: '0.5rem',
                border: '1px solid #e2e8f0',
                flexWrap: 'wrap'
              }}>
                <input 
                  type="date" 
                  value={customRange.start}
                  onChange={(e) => setCustomRange({...customRange, start: e.target.value})}
                  style={{ padding: '0.25rem', borderRadius: '4px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '0.9rem' }}
                />
                <span style={{ color: '#64748b', fontSize: '0.9rem' }}>to</span>
                <input 
                  type="date" 
                  value={customRange.end}
                  onChange={(e) => setCustomRange({...customRange, end: e.target.value})}
                  style={{ padding: '0.25rem', borderRadius: '4px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '0.9rem' }}
                />
                
                <button 
                  onClick={handleCustomSearch}
                  style={{
                    backgroundColor: THEME.primary,
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '0.4rem 0.8rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem',
                    fontSize: '0.9rem',
                    fontWeight: '600'
                  }}
                >
                  <Search size={14} /> Go
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Orders List */}
        {isLoading ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '4rem', color: '#64748b' }}>
            <Loader size={40} style={{ animation: 'spin 1s linear infinite', marginBottom: '1rem', color: THEME.primary }} />
            <p style={{ fontWeight: '500', fontSize: '1.1rem' }}>Loading your orders...</p>
            <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {filteredOrders.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '4rem', color: '#94a3b8' }}>
                <Package size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                <p>No orders found for the selected period.</p>
              </div>
            ) : (
              // FIX: Added 'index' to the map function
              filteredOrders.map((order, index) => {
                
                // FIX: Dynamically detect the ID to prevent React "key" warnings
                const actualOrderId = order.id || order.orderId || order.order_id || `ORD-${index}`;
                const orderId = order.actualOrderId
                
                // Safely handle formatting the items array
                let displayItems = "Details unavailable";
                if (Array.isArray(order.items)) {
                  displayItems = order.items.join(', ');
                } else if (typeof order.items === 'string') {
                  displayItems = order.items;
                }

                return (
                  <div key={actualOrderId} style={{ 
                    backgroundColor: 'white', 
                    borderRadius: '1rem', 
                    padding: '1.5rem',
                    border: '1px solid #e2e8f0',
                    transition: 'transform 0.2s',
                    cursor: 'pointer'
                  }}>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                      <div style={{ display: 'flex', gap: '1rem' }}>
                        <div style={{ backgroundColor: '#f1f5f9', padding: '0.75rem', borderRadius: '0.75rem', height: 'fit-content' }}>
                          <Package size={24} color="#475569" />
                        </div>
                        <div>
                          {/* Display the correct ID */}
                          <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#1e293b', margin: '0 0 0.25rem 0' }}>
                            {actualOrderId}
                          </h3>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', fontSize: '0.9rem' }}>
                            <Calendar size={14} /> {order.date || 'Unknown Date'}
                          </div>
                        </div>
                      </div>

                      <div style={{ textAlign: 'right' }}>
                         <span style={{ 
                           display: 'inline-block', 
                           padding: '0.25rem 0.75rem', 
                           borderRadius: '9999px', 
                           backgroundColor: `${getStatusColor(order.status)}15`, 
                           color: getStatusColor(order.status),
                           fontWeight: '700',
                           fontSize: '0.85rem',
                           marginBottom: '0.5rem',
                           textTransform: 'capitalize'
                         }}>
                           {order.status || 'Pending'}
                         </span>
                         <div style={{ fontWeight: 'bold', fontSize: '1.2rem', color: '#0f172a' }}>
                           ₹{order.total || 0}
                         </div>
                      </div>
                    </div>

                    <div style={{ borderTop: '1px solid #f1f5f9', margin: '1rem 0' }}></div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <p style={{ margin: 0, color: '#64748b', fontSize: '0.95rem', maxWidth: '75%', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        <span style={{ fontWeight: '600', color: '#334155' }}>Items: </span> 
                        {/* Display safely formatted items */}
                        {displayItems}
                      </p>
                      <button onClick={(e) => {e.stopPropagation(); navigate(`/order/${orderId}`);}} style={{ color: THEME.primary, background: 'none', border: 'none', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        View Details <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrders;