import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, ShoppingCart, Calendar, Package, 
  History, CreditCard, Truck, LogOut, Search, Filter, Eye, Download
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
  useEffect(() => { if (!localStorage.getItem('adminAuth')) navigate('/admin-panel'); }, [navigate]);

  const orders = [
    { id: 'ORD-001', date: '2026-02-09', customer: 'Rajesh Kumar', phone: '+91 98765 43210', items: 3, total: 1250, payment: 'Online', status: 'Delivered', delivered: '2026-02-09' },
    { id: 'ORD-002', date: '2026-02-08', customer: 'Priya Sharma', phone: '+91 87654 32109', items: 1, total: 450, payment: 'COD', status: 'Delivered', delivered: '2026-02-08' },
    { id: 'ORD-003', date: '2026-02-08', customer: 'Amit Patel', phone: '+91 76543 21098', items: 5, total: 2100, payment: 'Online', status: 'Delivered', delivered: '2026-02-08' },
    { id: 'ORD-004', date: '2026-02-07', customer: 'Neha Singh', phone: '+91 65432 10987', items: 2, total: 780, payment: 'Online', status: 'Cancelled', delivered: '-' },
    { id: 'ORD-005', date: '2026-02-07', customer: 'Suresh Reddy', phone: '+91 54321 09876', items: 4, total: 1890, payment: 'COD', status: 'Delivered', delivered: '2026-02-07' },
    { id: 'ORD-006', date: '2026-02-06', customer: 'Anjali Verma', phone: '+91 43210 98765', items: 2, total: 650, payment: 'Online', status: 'Delivered', delivered: '2026-02-06' },
    { id: 'ORD-007', date: '2026-02-06', customer: 'Vikram Singh', phone: '+91 32109 87654', items: 6, total: 3200, payment: 'Online', status: 'Delivered', delivered: '2026-02-06' },
    { id: 'ORD-008', date: '2026-02-05', customer: 'Deepa Nair', phone: '+91 21098 76543', items: 1, total: 320, payment: 'COD', status: 'Returned', delivered: '2026-02-05' },
    { id: 'ORD-009', date: '2026-02-05', customer: 'Rahul Mehta', phone: '+91 10987 65432', items: 3, total: 1450, payment: 'Online', status: 'Delivered', delivered: '2026-02-05' },
    { id: 'ORD-010', date: '2026-02-04', customer: 'Kavita Das', phone: '+91 09876 54321', items: 2, total: 890, payment: 'COD', status: 'Delivered', delivered: '2026-02-04' },
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Delivered': return { bg: '#dcfce7', color: '#166534' };
      case 'Cancelled': return { bg: '#fee2e2', color: '#991b1b' };
      case 'Returned': return { bg: '#ffedd5', color: '#9a3412' };
      default: return { bg: '#f1f5f9', color: '#475569' };
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: "'Plus Jakarta Sans', sans-serif", backgroundColor: '#f0fdf4' }}>
      <Sidebar activePage="Order History" />
      <main className="admin-main" style={{ marginLeft: '260px', flex: 1, padding: '2rem', maxWidth: '1600px' }}>
        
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

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
          <StatCard title="Total Orders" value="10" />
          <StatCard title="Delivered" value="8" />
          <StatCard title="Cancelled" value="1" />
          <StatCard title="Total Revenue" value="₹11,880" />
        </div>

        {/* Filters */}
        <div style={{ backgroundColor: 'white', padding: '1rem', borderRadius: '1rem', display: 'flex', gap: '1rem', marginBottom: '2rem', alignItems: 'center' }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            <input type="text" placeholder="Search by order ID, customer name..." style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 3rem', borderRadius: '0.5rem', border: '1px solid #f1f5f9', outline: 'none' }} />
          </div>
          <select style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #f1f5f9', color: '#475569', minWidth: '150px' }}>
            <option>Status</option>
            <option>Delivered</option>
            <option>Cancelled</option>
          </select>
          <select style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #f1f5f9', color: '#475569', minWidth: '150px' }}>
            <option>Date Range</option>
            <option>Last 7 Days</option>
            <option>Last Month</option>
          </select>
        </div>

        {/* Orders Table */}
        <div style={{ backgroundColor: 'white', borderRadius: '1rem', overflowX: 'auto', overflowY: 'hidden', border: '1px solid #e2e8f0' }}>
          <div style={{ padding: '1.5rem', borderBottom: '1px solid #f1f5f9' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#0f172a', margin: 0 }}>Order Records</h3>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ backgroundColor: '#f8fafc', color: '#475569', fontSize: '0.9rem' }}>
                <th style={{ padding: '1rem' }}>Order ID</th>
                <th style={{ padding: '1rem' }}>Date</th>
                <th style={{ padding: '1rem' }}>Customer</th>
                <th style={{ padding: '1rem' }}>Phone</th>
                <th style={{ padding: '1rem' }}>Items</th>
                <th style={{ padding: '1rem' }}>Total</th>
                <th style={{ padding: '1rem' }}>Payment</th>
                <th style={{ padding: '1rem' }}>Status</th>
                <th style={{ padding: '1rem' }}>Delivered</th>
                <th style={{ padding: '1rem', textAlign: 'center' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '1rem', fontWeight: '600', color: '#0f172a' }}>{order.id}</td>
                  <td style={{ padding: '1rem', color: '#64748b', fontSize: '0.9rem' }}>{order.date}</td>
                  <td style={{ padding: '1rem', color: '#334155' }}>{order.customer}</td>
                  <td style={{ padding: '1rem', color: '#64748b', fontSize: '0.9rem' }}>{order.phone}</td>
                  <td style={{ padding: '1rem', color: '#334155' }}>{order.items}</td>
                  <td style={{ padding: '1rem', fontWeight: '600' }}>₹{order.total}</td>
                  <td style={{ padding: '1rem', color: '#64748b' }}>{order.payment}</td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{ padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.8rem', fontWeight: '600', backgroundColor: getStatusStyle(order.status).bg, color: getStatusStyle(order.status).color }}>
                      {order.status}
                    </span>
                  </td>
                  <td style={{ padding: '1rem', color: '#64748b', fontSize: '0.9rem' }}>{order.delivered}</td>
                  <td style={{ padding: '1rem', textAlign: 'center' }}>
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#0B2B26' }}><Eye size={18} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {/* Pagination */}
          <div style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f1f5f9', color: '#64748b', fontSize: '0.9rem' }}>
            <span>Showing 1 to 10 of 156 orders</span>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button style={{ padding: '0.4rem 0.8rem', border: '1px solid #e2e8f0', borderRadius: '0.4rem', backgroundColor: 'white', cursor: 'pointer' }}>Previous</button>
              <button style={{ padding: '0.4rem 0.8rem', border: '1px solid #0B2B26', borderRadius: '0.4rem', backgroundColor: '#0B2B26', color: 'white' }}>1</button>
              <button style={{ padding: '0.4rem 0.8rem', border: '1px solid #e2e8f0', borderRadius: '0.4rem', backgroundColor: 'white', cursor: 'pointer' }}>2</button>
              <button style={{ padding: '0.4rem 0.8rem', border: '1px solid #e2e8f0', borderRadius: '0.4rem', backgroundColor: 'white', cursor: 'pointer' }}>3</button>
              <button style={{ padding: '0.4rem 0.8rem', border: '1px solid #e2e8f0', borderRadius: '0.4rem', backgroundColor: 'white', cursor: 'pointer' }}>Next</button>
            </div>
          </div>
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