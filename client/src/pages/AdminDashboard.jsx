import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, ShoppingCart, Calendar, Package, 
  History, CreditCard, Truck, LogOut 
} from 'lucide-react';

const AdminDashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem('adminAuth')) navigate('/admin-panel');
  }, [navigate]);

  // --- MOCK DATA ---
  const recentOrders = [
    { id: 'ORD-001', customer: 'Rajesh Kumar', items: 3, total: 1250, status: 'Processing', time: '10 min ago' },
    { id: 'ORD-002', customer: 'Priya Sharma', items: 1, total: 450, status: 'Pending', time: '25 min ago' },
    { id: 'ORD-003', customer: 'Amit Patel', items: 5, total: 2100, status: 'Delivered', time: '1 hour ago' },
    { id: 'ORD-004', customer: 'Neha Singh', items: 2, total: 780, status: 'Processing', time: '2 hours ago' },
    { id: 'ORD-005', customer: 'Vikram Malhotra', items: 4, total: 1500, status: 'Delivered', time: '3 hours ago' },
  ];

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
          <NavItem icon={<LayoutDashboard size={20} />} label="Dashboard" active onClick={() => navigate('/admin/dashboard')} />
          <NavItem icon={<ShoppingCart size={20} />} label="Today's Orders" onClick={() => navigate('/admin/todays-orders')} />
          <NavItem icon={<Calendar size={20} />} label="Monthly Orders" onClick={() => navigate('/admin/monthly-orders')} />
          <NavItem icon={<Package size={20} />} label="Stock Management" onClick={() => navigate('/admin/stock')} />
          <NavItem icon={<History size={20} />} label="Order History" onClick={() => navigate('/admin/history')} />
          <NavItem icon={<CreditCard size={20} />} label="Payment Transactions" onClick={() => navigate('/admin/payments')} />
          <NavItem icon={<Truck size={20} />} label="Delivery Status" onClick={() => navigate('/admin/delivery')} />
        </nav>

        <div style={{ padding: '1.5rem' }}>
          <button onClick={() => {localStorage.removeItem('adminAuth'); navigate('/admin-panel');}} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', width: '100%', padding: '0.75rem', backgroundColor: 'rgba(255,255,255,0.05)', color: '#ef4444', border: 'none', borderRadius: '0.5rem', cursor: 'pointer', fontWeight: '600' }}>
            <LogOut size={20} /> Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="admin-main" style={{ marginLeft: '260px', flex: 1, padding: '1.5rem clamp(1.25rem, 4vw, 2rem)' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#0f172a', margin: 0 }}>Dashboard</h2>
            <p style={{ color: '#64748b', marginTop: '0.25rem' }}>Welcome back! Here's what's happening today.</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ textAlign: 'right' }}>
               <div style={{ fontWeight: '600', color: '#0f172a' }}>Admin User</div>
               <div style={{ fontSize: '0.85rem', color: '#64748b' }}>admin@medicare.com</div>
            </div>
            <div style={{ width: '40px', height: '40px', backgroundColor: '#0B2B26', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>A</div>
          </div>
        </div>

        {/* 1. Stats Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          <StatCard title="Today's Orders" value="48" subtext="+12% from yesterday" icon={<ShoppingCart />} bg="#eff6ff" color="#3b82f6" />
          <StatCard title="Total Revenue" value="₹45,678" subtext="+8.2% from yesterday" icon={<span>₹</span>} bg="#ecfdf5" color="#10b981" />
          <StatCard title="Low Stock Items" value="12" subtext="-3 from yesterday" icon={<span>!</span>} bg="#fff7ed" color="#ea580c" />
          <StatCard title="Completed Orders" value="156" subtext="+23% from yesterday" icon={<Truck />} bg="#f0fdf4" color="#16a34a" />
        </div>

        {/* 2. Charts Section */}
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,2fr) minmax(0,1fr)', gap: '1.5rem', marginBottom: '2rem', alignItems: 'stretch' }}>
          
          {/* Sales Overview (Straight Line Area Chart) */}
          <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#0f172a', marginBottom: '1.5rem' }}>Sales Overview</h3>
            <LivelyAreaChart color="#0B2B26" />
          </div>

          {/* Order Status (Donut Chart) */}
          <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#0f172a', marginBottom: '1.5rem' }}>Order Status</h3>
            <LivelyDonutChart />
          </div>
        </div>

        {/* 3. Recent Orders Table */}
        <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#0f172a', marginBottom: '1.5rem' }}>Recent Orders</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ color: '#64748b', fontSize: '0.9rem', borderBottom: '1px solid #e2e8f0' }}>
                <th style={{ padding: '1rem' }}>Order ID</th>
                <th style={{ padding: '1rem' }}>Customer</th>
                <th style={{ padding: '1rem' }}>Items</th>
                <th style={{ padding: '1rem' }}>Total</th>
                <th style={{ padding: '1rem' }}>Status</th>
                <th style={{ padding: '1rem' }}>Time</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order, idx) => (
                <tr key={idx} style={{ borderBottom: idx !== recentOrders.length -1 ? '1px solid #f8fafc' : 'none' }}>
                  <td style={{ padding: '1rem', fontWeight: '600', color: '#0f172a' }}>{order.id}</td>
                  <td style={{ padding: '1rem', color: '#334155' }}>{order.customer}</td>
                  <td style={{ padding: '1rem', color: '#334155' }}>{order.items}</td>
                  <td style={{ padding: '1rem', fontWeight: '600', color: '#0f172a' }}>₹{order.total}</td>
                  <td style={{ padding: '1rem' }}>
                    <StatusBadge status={order.status} />
                  </td>
                  <td style={{ padding: '1rem', color: '#94a3b8', fontSize: '0.9rem' }}>{order.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </main>
    </div>
  );
};

// --- CHART COMPONENTS (STRAIGHT LINES) ---

const LivelyAreaChart = ({ color }) => (
  <div style={{ height: '280px', position: 'relative', width: '100%' }}>
    <svg viewBox="0 0 800 250" style={{ width: '100%', height: '100%', overflow: 'visible' }} preserveAspectRatio="none">
      <defs>
        <linearGradient id="gradient" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.2" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      
      {/* Grid Lines */}
      {[0, 50, 100, 150, 200, 250].map(y => (
        <line key={y} x1="0" y1={y} x2="800" y2={y} stroke="#f1f5f9" strokeWidth="1" />
      ))}

      {/* STRAIGHT Line Area (Updated Path with 'L') */}
      <path 
        d="M0,200 L150,180 L300,140 L450,100 L600,120 L800,50 L800,250 L0,250 Z" 
        fill="url(#gradient)" stroke="none"
      />
      {/* STRAIGHT Line Stroke (Updated Path with 'L') */}
      <path 
        d="M0,200 L150,180 L300,140 L450,100 L600,120 L800,50" 
        fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
        className="draw-path"
      />
      
      {/* Interactive Points */}
      {[
        {x:0, y:200}, {x:150, y:180}, {x:300, y:140}, {x:450, y:100}, {x:600, y:120}, {x:800, y:50}
      ].map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="5" fill="white" stroke={color} strokeWidth="3" className="chart-point" />
      ))}
    </svg>
    
    {/* Labels */}
    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px', color: '#64748b', fontSize: '0.85rem' }}>
      <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
    </div>

    <style>{`
      .draw-path { stroke-dasharray: 2000; stroke-dashoffset: 2000; animation: dash 2s ease-out forwards; }
      @keyframes dash { to { stroke-dashoffset: 0; } }
      .chart-point:hover { r: 8px; cursor: pointer; transition: r 0.2s; }
    `}</style>
  </div>
);

const LivelyDonutChart = () => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
    <div style={{ position: 'relative', width: '220px', height: '220px' }}>
      <svg viewBox="0 0 36 36" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
        <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#f1f5f9" strokeWidth="3.8" />
        
        {/* Delivered (Green) */}
        <path className="donut-segment" strokeDasharray="63, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#10b981" strokeWidth="3.8" />
        
        {/* Processing (Blue) */}
        <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#3b82f6" strokeWidth="3.8" strokeDasharray="18, 100" strokeDashoffset="-63" className="donut-segment" />
        
        {/* Pending (Orange) */}
        <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#f59e0b" strokeWidth="3.8" strokeDasharray="15, 100" strokeDashoffset="-81" className="donut-segment" />
        
        {/* Cancelled (Red) */}
        <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#ef4444" strokeWidth="3.8" strokeDasharray="4, 100" strokeDashoffset="-96" className="donut-segment" />
      </svg>
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
        <div style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#0f172a' }}>1,250</div>
        <div style={{ fontSize: '0.9rem', color: '#64748b' }}>Total Orders</div>
      </div>
    </div>
    
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center', marginTop: '2rem' }}>
       <Legend color="#10b981" label="Delivered (63%)" />
       <Legend color="#3b82f6" label="Processing (18%)" />
       <Legend color="#f59e0b" label="Pending (15%)" />
       <Legend color="#ef4444" label="Cancelled (4%)" />
    </div>
    <style>{`
      .donut-segment { animation: fillChart 1.5s ease-out forwards; opacity: 0; }
      @keyframes fillChart { to { opacity: 1; } }
    `}</style>
  </div>
);

// --- HELPER COMPONENTS ---
const NavItem = ({ icon, label, active, onClick }) => (
  <div onClick={onClick} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.8rem 1rem', borderRadius: '0.5rem', cursor: 'pointer', backgroundColor: active ? 'rgba(255,255,255,0.1)' : 'transparent', color: active ? '#ffffff' : '#94a3b8', fontWeight: active ? '600' : '500', transition: 'all 0.2s' }}>
    {icon} <span>{label}</span>
  </div>
);

const StatCard = ({ title, value, subtext, icon, bg, color }) => (
  <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'transform 0.2s', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
    <div>
      <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{title}</p>
      <h3 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#0f172a', margin: 0 }}>{value}</h3>
      <p style={{ fontSize: '0.8rem', color: subtext.includes('+') ? '#10b981' : '#ef4444', marginTop: '0.5rem' }}>{subtext}</p>
    </div>
    <div style={{ width: '50px', height: '50px', borderRadius: '12px', backgroundColor: bg, color: color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {icon}
    </div>
  </div>
);

const StatusBadge = ({ status }) => {
  const styles = {
    'Processing': { bg: '#dbeafe', text: '#2563eb' },
    'Pending': { bg: '#ffedd5', text: '#ea580c' },
    'Delivered': { bg: '#dcfce7', text: '#16a34a' },
  };
  const style = styles[status] || { bg: '#f1f5f9', text: '#64748b' };
  return (
    <span style={{ padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.8rem', fontWeight: '600', backgroundColor: style.bg, color: style.text }}>
      {status}
    </span>
  );
};

const Legend = ({ color, label }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#64748b' }}>
    <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: color }}></div>
    {label}
  </div>
);

export default AdminDashboard;