import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, ShoppingCart, Calendar, Package, 
  History, CreditCard, Truck, LogOut, Search, Filter, Eye, CheckCircle 
} from 'lucide-react';

const TodayOrders = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const isAdmin = localStorage.getItem('adminAuth');
    if (!isAdmin) navigate('/admin-panel');
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    navigate('/admin-panel');
  };

  const orders = [
    {
      id: 'ORD-045',
      time: '09:15 AM',
      customer: 'Rajesh Kumar',
      phone: '+91 98765 43210',
      address: '123 MG Road, Mumbai',
      items: [
        { name: 'Paracetamol 500mg', qty: 2, price: 100 },
        { name: 'Vitamin D3', qty: 1, price: 350 }
      ],
      total: 450,
      status: 'Pending',
      payment: 'Online'
    },
    {
      id: 'ORD-046',
      time: '10:30 AM',
      customer: 'Priya Sharma',
      phone: '+91 87654 32109',
      address: '456 Park Street, Delhi',
      items: [
        { name: 'Crocin Advance', qty: 3, price: 135 },
        { name: 'Vicks Vaporub', qty: 1, price: 120 }
      ],
      total: 255,
      status: 'Processing',
      payment: 'COD'
    },
    {
      id: 'ORD-047',
      time: '11:45 AM',
      customer: 'Amit Patel',
      phone: '+91 76543 21098',
      address: '789 Lane 5, Bangalore',
      items: [
        { name: 'Dolo 650', qty: 2, price: 60 },
        { name: 'Cetrizine', qty: 1, price: 80 }
      ],
      total: 140,
      status: 'Out for Delivery',
      payment: 'Online'
    }
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Pending': return { bg: '#ffedd5', color: '#ea580c' }; 
      case 'Processing': return { bg: '#dbeafe', color: '#2563eb' }; 
      case 'Out for Delivery': return { bg: '#f3e8ff', color: '#9333ea' }; 
      default: return { bg: '#f1f5f9', color: '#64748b' };
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: "'Plus Jakarta Sans', sans-serif", backgroundColor: '#f0fdf4' }}>
      
      {/* SIDEBAR */}
      <aside className="admin-sidebar" style={{ width: '260px', backgroundColor: '#0B2B26', color: 'white', display: 'flex', flexDirection: 'column', position: 'fixed', height: '100vh', zIndex: 50 }}>
        <div style={{ padding: '2rem 1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: 0 }}>MediCare Admin</h1>
          <p style={{ fontSize: '0.8rem', color: '#94a3b8', margin: 0 }}>Medicine Management</p>
        </div>
        
        {/* --- FIXED NAVIGATION: Added missing onClick handlers --- */}
        <nav style={{ flex: 1, padding: '1.5rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <NavItem icon={<LayoutDashboard size={20} />} label="Dashboard" onClick={() => navigate('/admin/dashboard')} />
          <NavItem icon={<ShoppingCart size={20} />} label="Today's Orders" active />
          <NavItem icon={<Calendar size={20} />} label="Monthly Orders" onClick={() => navigate('/admin/monthly-orders')} />
          <NavItem icon={<Package size={20} />} label="Stock Management" onClick={() => navigate('/admin/stock')} />
          <NavItem icon={<History size={20} />} label="Order History" onClick={() => navigate('/admin/history')} />
          <NavItem icon={<CreditCard size={20} />} label="Payment Transactions" onClick={() => navigate('/admin/payments')} />
          <NavItem icon={<Truck size={20} />} label="Delivery Status" onClick={() => navigate('/admin/delivery')} />
        </nav>

        <div style={{ padding: '1.5rem' }}>
          <button onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', width: '100%', padding: '0.75rem', backgroundColor: 'rgba(255,255,255,0.05)', color: '#ef4444', border: 'none', borderRadius: '0.5rem', cursor: 'pointer', fontWeight: '600' }}>
            <LogOut size={20} /> Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="admin-main" style={{ marginLeft: '260px', flex: 1, padding: '1.5rem clamp(1.25rem, 4vw, 2rem)', maxWidth: '1600px' }}>
        
        <header style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
             <div style={{ textAlign: 'right' }}>
               <div style={{ fontWeight: '600', color: '#0f172a' }}>Admin User</div>
               <div style={{ fontSize: '0.85rem', color: '#64748b' }}>admin@medicare.com</div>
             </div>
             <div style={{ width: '40px', height: '40px', backgroundColor: '#0B2B26', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>A</div>
          </div>
        </header>

        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#0f172a', margin: '0 0 0.5rem 0' }}>Today's Orders</h1>
          <p style={{ color: '#64748b', margin: 0 }}>Tuesday, February 10, 2026</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          <MiniStat title="Total Orders" value="5" />
          <MiniStat title="Total Revenue" value="₹1340" />
          <MiniStat title="Pending" value="1" />
          <MiniStat title="Delivered" value="1" />
        </div>

        {/* Search & Filter */}
        <div style={{ backgroundColor: 'white', padding: '1rem', borderRadius: '1rem', display: 'flex', gap: '1rem', marginBottom: '2rem', boxShadow: '0 2px 5px rgba(0,0,0,0.02)' }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            <input type="text" placeholder="Search by order ID, customer name..." style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 3rem', borderRadius: '0.5rem', border: '1px solid #e2e8f0', outline: 'none', fontFamily: 'inherit' }} />
          </div>
          <button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0 1.5rem', border: '1px solid #e2e8f0', borderRadius: '0.5rem', backgroundColor: '#f8fafc', cursor: 'pointer', fontWeight: '600', color: '#475569' }}>
            <Filter size={18} /> Filters
          </button>
        </div>

        {/* Orders List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {orders.map(order => (
            <div key={order.id} style={{ backgroundColor: '#fafffb', border: '1px solid #dcfce7', borderRadius: '1rem', padding: '1.5rem' }}>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#0f172a', margin: 0 }}>{order.id}</h3>
                    <span style={{ fontSize: '0.9rem', color: '#64748b' }}>{order.time}</span>
                  </div>
                  <div style={{ marginTop: '0.75rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                    <div>
                      <span style={{ fontSize: '0.85rem', color: '#64748b', display: 'block' }}>Customer</span>
                      <span style={{ fontWeight: '600', color: '#1e293b' }}>{order.customer}</span>
                      <div style={{ fontSize: '0.85rem', color: '#64748b' }}>{order.phone}</div>
                    </div>
                    <div>
                      <span style={{ fontSize: '0.85rem', color: '#64748b', display: 'block' }}>Delivery Address</span>
                      <span style={{ color: '#334155' }}>{order.address}</span>
                    </div>
                  </div>
                </div>
                
                <span style={{ 
                  padding: '0.4rem 1rem', borderRadius: '9999px', fontSize: '0.9rem', fontWeight: '600',
                  backgroundColor: getStatusStyle(order.status).bg, color: getStatusStyle(order.status).color
                }}>
                  {order.status}
                </span>
              </div>

              <div style={{ borderTop: '1px solid #ecfdf5', borderBottom: '1px solid #ecfdf5', padding: '1rem 0', marginBottom: '1rem' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ textAlign: 'left', fontSize: '0.9rem', color: '#0f172a' }}>
                      <th style={{ paddingBottom: '0.5rem', fontWeight: '600' }}>Items:</th>
                      <th style={{ paddingBottom: '0.5rem', textAlign: 'right' }}></th>
                    </tr>
                  </thead>
                  <tbody>
                    {order.items.map((item, idx) => (
                      <tr key={idx} style={{ fontSize: '0.95rem', color: '#475569' }}>
                        <td style={{ padding: '0.25rem 0' }}>{item.name} x {item.qty}</td>
                        <td style={{ padding: '0.25rem 0', textAlign: 'right' }}>₹{item.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '0.25rem' }}>
                    <span style={{ fontWeight: '600', color: '#0f172a' }}>Total</span>
                    <span style={{ fontWeight: 'bold', fontSize: '1.1rem', color: '#0f172a' }}>₹{order.total}</span>
                  </div>
                  <div style={{ fontSize: '0.9rem', color: '#64748b' }}>Payment: <span style={{ fontWeight: '600', color: '#0f172a' }}>{order.payment}</span></div>
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: '#f0fdf4', color: '#166534', border: '1px solid #bbf7d0', padding: '0.6rem 1.2rem', borderRadius: '0.5rem', fontWeight: '600', cursor: 'pointer' }}>
                    <Eye size={18} /> View Details
                  </button>
                  {order.status === 'Pending' && (
                    <button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: '#0B2B26', color: 'white', border: 'none', padding: '0.6rem 1.2rem', borderRadius: '0.5rem', fontWeight: '600', cursor: 'pointer' }}>
                      <CheckCircle size={18} /> Process Order
                    </button>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

      </main>
    </div>
  );
};

const NavItem = ({ icon, label, active, onClick }) => (
  <div onClick={onClick} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.8rem 1rem', borderRadius: '0.5rem', cursor: 'pointer', backgroundColor: active ? 'rgba(255,255,255,0.1)' : 'transparent', color: active ? '#ffffff' : '#94a3b8', fontWeight: active ? '600' : '500', transition: 'all 0.2s' }}>
    {icon} <span>{label}</span>
  </div>
);

const MiniStat = ({ title, value }) => (
  <div style={{ backgroundColor: '#fafffb', padding: '1.5rem', borderRadius: '0.75rem', border: '1px solid #dcfce7' }}>
    <p style={{ color: '#64748b', fontSize: '0.85rem', marginBottom: '0.5rem' }}>{title}</p>
    <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#0f172a', margin: 0 }}>{value}</h3>
  </div>
);

export default TodayOrders;