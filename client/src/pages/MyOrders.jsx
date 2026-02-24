import React, { useState } from 'react';
import { Package, Calendar, ChevronRight, Filter, ShoppingBag, Search } from 'lucide-react';
import { THEME } from '../theme';

const MyOrders = () => {
  const [filterType, setFilterType] = useState('all'); // all, 30days, 3months, custom
  const [customRange, setCustomRange] = useState({ start: '', end: '' });
  const [activeCustomFilter, setActiveCustomFilter] = useState(null); // Stores the range ONLY after clicking search

  // Mock Order Data
  const orders = [
    {
      id: 'ORD-2024-001',
      date: '2024-02-10', // YYYY-MM-DD
      status: 'Delivered',
      total: 450,
      items: ['Paracetamol 500mg', 'Vitamin C 1000mg']
    },
    {
      id: 'ORD-2024-002',
      date: '2024-01-25',
      status: 'Delivered',
      total: 1200,
      items: ['Amoxicillin 250mg', 'Cough Syrup', 'Pain Relief Gel']
    },
    {
      id: 'ORD-2023-12-15',
      date: '2023-12-15',
      status: 'Delivered',
      total: 850,
      items: ['Protein Powder', 'Multivitamins']
    },
    {
      id: 'ORD-2023-10-05',
      date: '2023-10-05',
      status: 'Cancelled',
      total: 300,
      items: ['Bandages', 'Antiseptic Liquid']
    },
  ];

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
        // Include the end date fully
        end.setHours(23, 59, 59, 999);
        return orderDate >= start && orderDate <= end;
      }

      return true; // 'all' or 'custom' before search is clicked
    });
  };

  const filteredOrders = getFilteredOrders();

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered': return '#16a34a';
      case 'Processing': return '#ea580c';
      case 'Cancelled': return '#dc2626';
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
                
                {/* SEARCH BUTTON */}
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
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {filteredOrders.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem', color: '#94a3b8' }}>
              <Package size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
              <p>No orders found for the selected period.</p>
            </div>
          ) : (
            filteredOrders.map(order => (
              <div key={order.id} style={{ 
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
                      <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#1e293b', margin: '0 0 0.25rem 0' }}>{order.id}</h3>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', fontSize: '0.9rem' }}>
                        <Calendar size={14} /> {order.date}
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
                       marginBottom: '0.5rem'
                     }}>
                       {order.status}
                     </span>
                     <div style={{ fontWeight: 'bold', fontSize: '1.2rem', color: '#0f172a' }}>₹{order.total}</div>
                  </div>
                </div>

                <div style={{ borderTop: '1px solid #f1f5f9', margin: '1rem 0' }}></div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <p style={{ margin: 0, color: '#64748b', fontSize: '0.95rem' }}>
                    <span style={{ fontWeight: '600', color: '#334155' }}>Items: </span> 
                    {order.items.join(', ')}
                  </p>
                  <button style={{ color: THEME.primary, background: 'none', border: 'none', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    View Details <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default MyOrders;