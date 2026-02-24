import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, ShoppingCart, Calendar, Package, 
  History, CreditCard, Truck, LogOut, Search, 
  MapPin, Phone, CheckCircle, AlertCircle, Map
} from 'lucide-react';

// --- Sidebar Component (Consistent Layout) ---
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

// --- Main Page Component ---
const DeliveryStatus = () => {
  const navigate = useNavigate();
  useEffect(() => { if (!localStorage.getItem('adminAuth')) navigate('/admin-panel'); }, [navigate]);

  // Mock Data from images
  const deliveries = [
    { 
      id: 'DEL-001', orderId: 'ORD-047', status: 'Out for Delivery', eta: '30 mins', progress: 85,
      customer: { name: 'Amit Patel', phone: '+91 76543 21098', address: '789 Lane 5, Bangalore, Karnataka - 560001' },
      driver: { name: 'Ramesh Kumar', phone: '+91 99887 76655', items: 2, distance: '3.5 km' }
    },
    { 
      id: 'DEL-007', orderId: 'ORD-053', status: 'Delayed', eta: '3 hours', progress: 40,
      customer: { name: 'Sunil Patel', phone: '+91 21098 76543', address: '123 SG Highway, Ahmedabad, Gujarat - 380001' },
      driver: { name: 'Suresh Singh', phone: '+91 88776 65544', items: 5, distance: '15.2 km' }
    },
    { 
      id: 'DEL-008', orderId: 'ORD-054', status: 'In Transit', eta: '1.5 hours', progress: 60,
      customer: { name: 'Meena Nair', phone: '+91 10987 65432', address: '456 MG Road, Kochi, Kerala - 682001' },
      driver: { name: 'Vikram Rao', phone: '+91 77665 54433', items: 2, distance: '9.4 km' }
    },
    { 
      id: 'DEL-009', orderId: 'ORD-055', status: 'Delivered', eta: 'Delivered', progress: 100,
      customer: { name: 'Anita Reddy', phone: '+91 32109 87654', address: '890 Anna Salai, Chennai, Tamil Nadu - 600001' },
      driver: { name: 'Ramesh Kumar', phone: '+91 99887 76655', items: 3, distance: '6.1 km' }
    }
  ];

  const getStatusBadge = (status) => {
    switch(status) {
      case 'Out for Delivery': return { bg: '#dbeafe', color: '#2563eb' };
      case 'Delayed': return { bg: '#fee2e2', color: '#dc2626' };
      case 'In Transit': return { bg: '#f3e8ff', color: '#9333ea' };
      case 'Delivered': return { bg: '#dcfce7', color: '#16a34a' };
      default: return { bg: '#f1f5f9', color: '#64748b' };
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: "'Plus Jakarta Sans', sans-serif", backgroundColor: '#f0fdf4' }}>
      <Sidebar activePage="Delivery Status" />
      <main className="admin-main" style={{ marginLeft: '260px', flex: 1, padding: '2rem', maxWidth: '1600px' }}>
        
        {/* Header Profile */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '2rem' }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ textAlign: 'right' }}><div style={{ fontWeight: '600' }}>Admin User</div><div style={{ fontSize: '0.85rem', color: '#64748b' }}>admin@medicare.com</div></div>
              <div style={{ width: '40px', height: '40px', backgroundColor: '#0B2B26', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>A</div>
           </div>
        </div>

        {/* Page Title */}
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#0f172a', margin: '0 0 0.5rem 0' }}>Delivery Status</h1>
          <p style={{ color: '#64748b', margin: 0 }}>Track real-time delivery progress</p>
        </div>

        {/* Stats Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
          <StatCard title="Total Deliveries" value="8" icon={<Package />} bg="#eff6ff" color="#3b82f6" />
          <StatCard title="Out for Delivery" value="2" icon={<Truck />} bg="#f3e8ff" color="#9333ea" />
          <StatCard title="Delivered Today" value="2" icon={<CheckCircle />} bg="#ecfdf5" color="#16a34a" />
          <StatCard title="Delayed" value="1" icon={<AlertCircle />} bg="#fef2f2" color="#ef4444" />
        </div>

        {/* Search Bar */}
        <div style={{ backgroundColor: 'white', padding: '1rem', borderRadius: '1rem', display: 'flex', gap: '1rem', marginBottom: '2rem', alignItems: 'center' }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            <input type="text" placeholder="Search by order ID, customer, driver..." style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 3rem', borderRadius: '0.5rem', border: '1px solid #f1f5f9', outline: 'none' }} />
          </div>
          <select style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #f1f5f9', color: '#475569', minWidth: '150px' }}>
            <option>Status</option>
            <option>Out for Delivery</option>
            <option>Delayed</option>
            <option>Delivered</option>
          </select>
        </div>

        {/* Delivery Cards List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {deliveries.map(del => {
            const badgeStyle = getStatusBadge(del.status);
            return (
              <div key={del.id} style={{ backgroundColor: '#fafffb', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #e2e8f0', display: 'flex', gap: '2rem' }}>
                
                {/* Left: Info */}
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <div>
                      <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#0f172a', margin: 0 }}>{del.id}</h3>
                      <span style={{ fontSize: '0.9rem', color: '#64748b' }}>Order: {del.orderId}</span>
                    </div>
                    <span style={{ backgroundColor: badgeStyle.bg, color: badgeStyle.color, padding: '0.4rem 1rem', borderRadius: '9999px', fontSize: '0.85rem', fontWeight: '600' }}>
                      {del.status}
                    </span>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '1.5rem' }}>
                    {/* Customer Info */}
                    <div>
                      <div style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '0.25rem' }}>Customer Details</div>
                      <div style={{ fontWeight: '600', color: '#1e293b' }}>{del.customer.name}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#64748b', marginTop: '0.25rem' }}>
                        <Phone size={14} /> {del.customer.phone}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.85rem', color: '#64748b', marginTop: '0.25rem' }}>
                        <MapPin size={14} style={{ marginTop: '2px', flexShrink: 0 }} /> {del.customer.address}
                      </div>
                    </div>

                    {/* Driver Info */}
                    <div>
                      <div style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '0.25rem' }}>Driver Details</div>
                      <div style={{ fontWeight: '600', color: '#1e293b' }}>{del.driver.name}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#64748b', marginTop: '0.25rem' }}>
                        <Phone size={14} /> {del.driver.phone}
                      </div>
                      <div style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '0.25rem' }}>
                        Items: <span style={{ fontWeight: '600', color: '#334155' }}>{del.driver.items}</span> &nbsp;•&nbsp; Distance: <span style={{ fontWeight: '600', color: '#334155' }}>{del.driver.distance}</span>
                      </div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: '#64748b', marginBottom: '0.5rem' }}>
                      <span>Delivery Progress</span>
                      <span style={{ fontWeight: '600', color: '#0f172a' }}>ETA: {del.eta}</span>
                    </div>
                    <div style={{ width: '100%', height: '8px', backgroundColor: '#e2e8f0', borderRadius: '9999px', overflow: 'hidden' }}>
                      <div style={{ 
                        width: `${del.progress}%`, 
                        height: '100%', 
                        backgroundColor: del.status === 'Delayed' ? '#ef4444' : '#3b82f6', 
                        borderRadius: '9999px' 
                      }}></div>
                    </div>
                  </div>
                </div>

                {/* Right: Actions */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', justifyContent: 'center', minWidth: '140px' }}>
                  <button style={{ 
                    padding: '1rem', borderRadius: '0.75rem', border: '1px solid #166534', backgroundColor: '#f0fdf4', 
                    color: '#166534', fontWeight: '600', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem'
                  }}>
                    <Map size={24} /> Track
                  </button>
                  <button style={{ 
                    padding: '1rem', borderRadius: '0.75rem', border: '1px solid #e2e8f0', backgroundColor: '#f8fafc', 
                    color: '#475569', fontWeight: '600', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem'
                  }}>
                    <Phone size={24} /> Contact
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </main>
    </div>
  );
};

// --- Helper Stats Card ---
const StatCard = ({ title, value, icon, bg, color }) => (
  <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
    <div>
      <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{title}</p>
      <h3 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#0f172a', margin: 0 }}>{value}</h3>
    </div>
    <div style={{ width: '50px', height: '50px', borderRadius: '12px', backgroundColor: bg, color: color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {icon}
    </div>
  </div>
);

export default DeliveryStatus;