import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, ShoppingCart, Calendar, Package, 
  History, CreditCard, Truck, LogOut, Search, Filter, Eye, Download, Loader
} from 'lucide-react';

const Sidebar = ({ activePage }) => {
  const navigate = useNavigate();
  const handleLogout = () => { localStorage.removeItem('adminAuth'); navigate('/admin-panel'); };
  const navItems = [
    { icon: <LayoutDashboard size={20} />, label: "Dashboard", path: '/admin/dashboard' },
    { icon: <ShoppingCart size={20} />, label: "Today's Orders", path: '/admin/todays-orders' },
    { icon: <Calendar size={20} />, label: "Monthly Orders", path: '/admin/monthly-orders' },
    { icon: <Package size={20} />, label: "Stock Management", path: '/admin/stock' },
    { icon: <History size={20} />, label: "Order History", path: '/admin/history' },
    { icon: <CreditCard size={20} />, label: "Payment Transactions", path: '/admin/payments' },
    { icon: <Truck size={20} />, label: "Delivery Status", path: '/admin/delivery' },
  ];
  return (
    <aside className="admin-sidebar" style={{ width: '260px', backgroundColor: '#0B2B26', color: 'white', display: 'flex', flexDirection: 'column', position: 'fixed', height: '100vh', zIndex: 50 }}>
      <div style={{ padding: '2rem 1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: 0 }}>MediCare Admin</h1>
        <p style={{ fontSize: '0.8rem', color: '#94a3b8', margin: 0 }}>Medicine Management</p>
      </div>
      <nav style={{ flex: 1, padding: '1.5rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {navItems.map(item => (
          <div key={item.label} onClick={() => navigate(item.path)} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.8rem 1rem', borderRadius: '0.5rem', cursor: 'pointer', backgroundColor: activePage === item.label ? 'rgba(255,255,255,0.1)' : 'transparent', color: activePage === item.label ? '#ffffff' : '#94a3b8', fontWeight: activePage === item.label ? '600' : '500', transition: 'all 0.2s' }}>
            {item.icon} <span>{item.label}</span>
          </div>
        ))}
      </nav>
      <div style={{ padding: '1.5rem' }}>
        <button onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', width: '100%', padding: '0.75rem', backgroundColor: 'rgba(255,255,255,0.05)', color: '#ef4444', border: 'none', borderRadius: '0.5rem', cursor: 'pointer', fontWeight: '600' }}>
          <LogOut size={20} /> Logout
        </button>
      </div>
    </aside>
  );
};

const OrderHistory = () => {
  const navigate = useNavigate();
  
  // --- STATE ---
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Filters State
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('All');

  useEffect(() => { 
    if (!localStorage.getItem('adminAuth')) navigate('/admin-panel'); 
  }, [navigate]);

  // --- FETCH ALL ORDERS FROM FLASK ---
  useEffect(() => {
    const fetchAllOrders = async () => {
      setIsLoading(true);
      try {
        const response = await fetch('http://localhost:3000/api/admin/orders');
        if (response.ok) {
          const data = await response.json();
          setOrders(data.orders || []);
        } else {
          console.error("Failed to fetch admin orders");
        }
      } catch (error) {
        console.error("Error connecting to backend:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAllOrders();
  }, []);

  // --- DYNAMIC FILTERING LOGIC ---
  const filteredOrders = orders.filter(order => {
    // 1. Search Filter (Matches ID, Customer Name, or Phone)
    const matchesSearch = 
      (order.id && order.id.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (order.customer && order.customer.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (order.phone && order.phone.includes(searchTerm));

    // 2. Status Filter
    const matchesStatus = statusFilter === 'All' || (order.status && order.status.toLowerCase() === statusFilter.toLowerCase());

    // 3. Date Filter
    let matchesDate = true;
    if (dateFilter !== 'All' && order.date) {
      const orderDate = new Date(order.date);
      const today = new Date();
      if (dateFilter === 'Last 7 Days') {
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(today.getDate() - 7);
        matchesDate = orderDate >= sevenDaysAgo;
      } else if (dateFilter === 'Last Month') {
        const oneMonthAgo = new Date();
        oneMonthAgo.setMonth(today.getMonth() - 1);
        matchesDate = orderDate >= oneMonthAgo;
      }
    }

    return matchesSearch && matchesStatus && matchesDate;
  });

  // --- STATS CALCULATION (Based on ALL orders, not just filtered ones) ---
  const totalOrdersCount = orders.length;
  const deliveredCount = orders.filter(o => (o.status || '').toLowerCase() === 'delivered').length;
  const cancelledCount = orders.filter(o => (o.status || '').toLowerCase() === 'cancelled').length;
  const totalRevenue = orders.reduce((sum, order) => sum + (Number(order.total) || 0), 0);

  const getStatusStyle = (status) => {
    const s = status ? status.toLowerCase() : '';
    switch (s) {
      case 'delivered': return { bg: '#dcfce7', color: '#166534' };
      case 'shipped': return { bg: '#dbeafe', color: '#1e40af' };
      case 'out for delivery': return { bg: '#fef08a', color: '#854d0e' };
      case 'processing': return { bg: '#ffedd5', color: '#ea580c' };
      case 'placed': return { bg: '#f1f5f9', color: '#475569' };
      case 'cancelled': return { bg: '#fee2e2', color: '#991b1b' };
      default: return { bg: '#f1f5f9', color: '#475569' };
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: "'Plus Jakarta Sans', sans-serif", backgroundColor: '#f0fdf4' }}>
      <Sidebar activePage="Order History" />
      
      {/* Content wrapper with fixed left margin for Sidebar */}
      <main className="admin-main" style={{ marginLeft: '260px', flex: 1, padding: '2rem', maxWidth: '1600px', boxSizing: 'border-box' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '2rem' }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ textAlign: 'right' }}><div style={{ fontWeight: '600' }}>Admin User</div></div>
              <div style={{ width: '40px', height: '40px', backgroundColor: '#0B2B26', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>A</div>
           </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#0f172a', margin: '0 0 0.5rem 0' }}>Order History</h1>
            <p style={{ color: '#64748b', margin: 0 }}>Complete record of all orders</p>
          </div>
          <button style={{ 
            backgroundColor: 'white', border: '1px solid #e2e8f0', padding: '0.6rem 1rem', 
            borderRadius: '0.5rem', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' 
          }}>
            <Download size={18} /> Export
          </button>
        </div>

        {/* Dynamic Stats Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          <StatCard title="Total Orders" value={totalOrdersCount} />
          <StatCard title="Delivered" value={deliveredCount} />
          <StatCard title="Cancelled" value={cancelledCount} />
          <StatCard title="Total Revenue" value={`₹${totalRevenue.toLocaleString('en-IN')}`} />
        </div>

        {/* Filters - FIXED OVERLAPPING ISSUE */}
        <div style={{ 
          backgroundColor: 'white', padding: '1rem', borderRadius: '1rem', 
          display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem', alignItems: 'center' 
        }}>
          
          <div style={{ flex: '1 1 300px', position: 'relative' }}>
            <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            <input 
              type="text" 
              placeholder="Search by order ID, customer name, or phone..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 3rem', borderRadius: '0.5rem', border: '1px solid #e2e8f0', outline: 'none', boxSizing: 'border-box' }} 
            />
          </div>
          
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #e2e8f0', color: '#475569', minWidth: '160px', outline: 'none', cursor: 'pointer' }}
            >
              <option value="All">All Statuses</option>
              <option value="Placed">Placed</option>
              <option value="Processing">Processing</option>
              <option value="Shipped">Shipped</option>
              <option value="Out for Delivery">Out for Delivery</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>
            
            <select 
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #e2e8f0', color: '#475569', minWidth: '160px', outline: 'none', cursor: 'pointer' }}
            >
              <option value="All">All Time</option>
              <option value="Last 7 Days">Last 7 Days</option>
              <option value="Last Month">Last Month</option>
            </select>
          </div>

        </div>

        {/* Orders Table */}
        <div style={{ backgroundColor: 'white', borderRadius: '1rem', overflowX: 'auto', border: '1px solid #e2e8f0' }}>
          <div style={{ padding: '1.5rem', borderBottom: '1px solid #f1f5f9' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#0f172a', margin: 0 }}>
              Order Records <span style={{ color: '#94a3b8', fontWeight: 'normal', fontSize: '0.9rem', marginLeft: '0.5rem' }}>({filteredOrders.length} found)</span>
            </h3>
          </div>
          
          {isLoading ? (
            <div style={{ padding: '4rem', textAlign: 'center', color: '#64748b' }}>
              <Loader size={32} style={{ animation: 'spin 1s linear infinite', margin: '0 auto 1rem auto', color: '#0B2B26' }} />
              <p>Loading orders...</p>
              <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
            </div>
          ) : filteredOrders.length === 0 ? (
            <div style={{ padding: '4rem', textAlign: 'center', color: '#64748b' }}>
              <Package size={40} style={{ opacity: 0.5, marginBottom: '1rem' }} />
              <p>No orders match your current filters or search.</p>
            </div>
          ) : (
            <>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ backgroundColor: '#f8fafc', color: '#475569', fontSize: '0.9rem' }}>
                    <th style={{ padding: '1rem', whiteSpace: 'nowrap' }}>Order ID</th>
                    <th style={{ padding: '1rem', whiteSpace: 'nowrap' }}>Date</th>
                    <th style={{ padding: '1rem', whiteSpace: 'nowrap' }}>Customer</th>
                    <th style={{ padding: '1rem', whiteSpace: 'nowrap' }}>Phone</th>
                    <th style={{ padding: '1rem', whiteSpace: 'nowrap' }}>Items</th>
                    <th style={{ padding: '1rem', whiteSpace: 'nowrap' }}>Total</th>
                    <th style={{ padding: '1rem', whiteSpace: 'nowrap' }}>Payment</th>
                    <th style={{ padding: '1rem', whiteSpace: 'nowrap' }}>Status</th>
                    <th style={{ padding: '1rem', textAlign: 'center', whiteSpace: 'nowrap' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order, idx) => {
                    const orderId = order.id || order.orderId || order.order_id || `ORD-${idx}`;
                    const itemCount = Array.isArray(order.items) ? order.items.length : (order.items || 0);

                    return (
                      <tr key={orderId} style={{ borderBottom: '1px solid #f1f5f9', transition: 'background-color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f8fafc'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
                        <td style={{ padding: '1rem', fontWeight: '600', color: '#0f172a', whiteSpace: 'nowrap' }}>{orderId}</td>
                        <td style={{ padding: '1rem', color: '#64748b', fontSize: '0.9rem', whiteSpace: 'nowrap' }}>{order.date || 'N/A'}</td>
                        <td style={{ padding: '1rem', color: '#334155', whiteSpace: 'nowrap' }}>{order.customer || 'Unknown'}</td>
                        <td style={{ padding: '1rem', color: '#64748b', fontSize: '0.9rem', whiteSpace: 'nowrap' }}>{order.phone || 'N/A'}</td>
                        <td style={{ padding: '1rem', color: '#334155' }}>{itemCount}</td>
                        <td style={{ padding: '1rem', fontWeight: '600', whiteSpace: 'nowrap' }}>₹{order.total || 0}</td>
                        <td style={{ padding: '1rem', color: '#64748b', whiteSpace: 'nowrap' }}>{order.payment || 'COD'}</td>
                        <td style={{ padding: '1rem', whiteSpace: 'nowrap' }}>
                          <span style={{ 
                            padding: '0.35rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', 
                            fontWeight: '700', backgroundColor: getStatusStyle(order.status).bg, 
                            color: getStatusStyle(order.status).color, textTransform: 'uppercase', letterSpacing: '0.5px'
                          }}>
                            {order.status || 'Placed'}
                          </span>
                        </td>
                        <td style={{ padding: '1rem', textAlign: 'center' }}>
                          <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#0B2B26' }} title="View Details">
                            <Eye size={18} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              
              {/* Pagination (Visual Only) */}
              <div style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f1f5f9', color: '#64748b', fontSize: '0.9rem' }}>
                <span>Showing 1 to {filteredOrders.length} of {filteredOrders.length} orders</span>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button style={{ padding: '0.4rem 0.8rem', border: '1px solid #e2e8f0', borderRadius: '0.4rem', backgroundColor: 'white', cursor: 'pointer' }}>Previous</button>
                  <button style={{ padding: '0.4rem 0.8rem', border: '1px solid #0B2B26', borderRadius: '0.4rem', backgroundColor: '#0B2B26', color: 'white' }}>1</button>
                  <button style={{ padding: '0.4rem 0.8rem', border: '1px solid #e2e8f0', borderRadius: '0.4rem', backgroundColor: 'white', cursor: 'pointer' }}>Next</button>
                </div>
              </div>
            </>
          )}
        </div>

      </main>
    </div>
  );
};

const StatCard = ({ title, value }) => (
  <div style={{ backgroundColor: '#fafffb', padding: '1.5rem', borderRadius: '0.75rem', border: '1px solid #dcfce7' }}>
    <p style={{ color: '#64748b', fontSize: '0.85rem', marginBottom: '0.5rem' }}>{title}</p>
    <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#0f172a', margin: 0 }}>{value}</h3>
  </div>
);

export default OrderHistory;