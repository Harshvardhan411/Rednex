import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, ShoppingCart, Calendar, Package, History, CreditCard, Truck, LogOut } from 'lucide-react';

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

const MonthlyOrders = () => {
  const navigate = useNavigate();
  useEffect(() => { if (!localStorage.getItem('adminAuth')) navigate('/admin-panel'); }, [navigate]);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: "'Plus Jakarta Sans', sans-serif", backgroundColor: '#f0fdf4' }}>
      <Sidebar activePage="Monthly Orders" />
      <main className="admin-main" style={{ marginLeft: '260px', flex: 1, padding: '1.5rem clamp(1.25rem, 4vw, 2rem)', maxWidth: '1600px' }}>
        
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '2rem' }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ textAlign: 'right' }}><div style={{ fontWeight: '600' }}>Admin User</div></div>
              <div style={{ width: '40px', height: '40px', backgroundColor: '#0B2B26', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>A</div>
           </div>
        </div>

        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#0f172a', margin: '0 0 0.5rem 0' }}>Monthly Orders</h1>
        <p style={{ color: '#64748b', marginBottom: '2rem' }}>February 2026 Performance</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          <StatCard title="Total Orders" value="1,547" subtext="+18.5% from last month" icon={<ShoppingCart />} bg="#eff6ff" color="#3b82f6" />
          <StatCard title="Total Revenue" value="₹245,670" subtext="+22.3% from last month" icon={<span>₹</span>} bg="#ecfdf5" color="#10b981" />
          <StatCard title="Avg Order Value" value="₹159" subtext="+3.2% from last month" icon={<LayoutDashboard />} bg="#f0fdf4" color="#16a34a" />
          <StatCard title="Days Active" value="10 / 28" subtext="Current month" icon={<Calendar />} bg="#fefce8" color="#ca8a04" />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #e2e8f0' }}>
            <h3 style={{ margin: '0 0 1.5rem 0', color: '#0f172a', fontWeight: 'bold' }}>Daily Orders Trend</h3>
            <LivelyLineChart color="#0B2B26" />
          </div>
          <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #e2e8f0' }}>
            <h3 style={{ margin: '0 0 1.5rem 0', color: '#0f172a', fontWeight: 'bold' }}>Revenue Trend</h3>
            <LivelyLineChart color="#10b981" isGreen />
          </div>
        </div>

        <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #e2e8f0', marginBottom: '2rem' }}>
          <h3 style={{ margin: '0 0 1.5rem 0', color: '#0f172a', fontWeight: 'bold' }}>Category Performance</h3>
          <AnimatedBarChart />
        </div>

        {/* TOP SELLING PRODUCTS TABLE (DATA PRESERVED) */}
        <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #e2e8f0' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#0f172a', marginBottom: '1.5rem' }}>Top Selling Products</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left', color: '#64748b', fontSize: '0.9rem', borderBottom: '1px solid #f1f5f9' }}>
                <th style={{ padding: '1rem' }}>Rank</th>
                <th style={{ padding: '1rem' }}>Product</th>
                <th style={{ padding: '1rem' }}>Units Sold</th>
                <th style={{ padding: '1rem', textAlign: 'right' }}>Revenue</th>
              </tr>
            </thead>
            <tbody>
              {[
                { rank: 1, name: 'Paracetamol 500mg', units: 456, revenue: '22,800' },
                { rank: 2, name: 'Vitamin D3', units: 289, revenue: '101,150' },
                { rank: 3, name: 'Crocin Advance', units: 378, revenue: '17,010' },
                { rank: 4, name: 'Azithromycin 500mg', units: 234, revenue: '42,120' },
              ].map((item, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid #f8fafc' }}>
                  <td style={{ padding: '1rem' }}><span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '30px', height: '30px', backgroundColor: '#dcfce7', color: '#166534', borderRadius: '50%', fontWeight: 'bold', fontSize: '0.9rem' }}>{item.rank}</span></td>
                  <td style={{ padding: '1rem', fontWeight: '600', color: '#0f172a' }}>{item.name}</td>
                  <td style={{ padding: '1rem', color: '#334155' }}>{item.units}</td>
                  <td style={{ padding: '1rem', textAlign: 'right', fontWeight: '600', color: '#0f172a' }}>₹{item.revenue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

// --- STRAIGHT LINE CHART ---
const LivelyLineChart = ({ color, isGreen }) => (
  <div style={{ height: '250px', position: 'relative' }}>
    <svg viewBox="0 0 500 150" style={{ width: '100%', height: '100%', overflow: 'visible' }} preserveAspectRatio="none">
      <defs>
        <linearGradient id={`grad-${isGreen?'g':'d'}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Grid Lines */}
      {[0, 30, 60, 90, 120, 150].map(y => <line key={y} x1="0" y1={y} x2="500" y2={y} stroke="#f1f5f9" strokeWidth="1" />)}
      
      {/* Straight Line Stroke */}
      <path 
        d={isGreen ? "M0,120 L80,90 L160,110 L240,60 L320,80 L400,30 L500,20" : "M0,90 L80,110 L160,50 L240,80 L320,40 L400,30 L500,60"} 
        fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="draw-path"
      />
      {/* Fill Area */}
      <path 
        d={(isGreen ? "M0,120 L80,90 L160,110 L240,60 L320,80 L400,30 L500,20" : "M0,90 L80,110 L160,50 L240,80 L320,40 L400,30 L500,60") + " L500,150 L0,150 Z"} 
        fill={`url(#grad-${isGreen?'g':'d'})`} stroke="none" 
      />
      
      <text x="0" y="170" fill="#94a3b8" fontSize="12">Week 1</text>
      <text x="160" y="170" fill="#94a3b8" fontSize="12">Week 2</text>
      <text x="320" y="170" fill="#94a3b8" fontSize="12">Week 3</text>
      <text x="460" y="170" fill="#94a3b8" fontSize="12">Week 4</text>
    </svg>
    <style>{`
      .draw-path { stroke-dasharray: 1000; stroke-dashoffset: 1000; animation: dash 2s ease-out forwards; }
      @keyframes dash { to { stroke-dashoffset: 0; } }
    `}</style>
  </div>
);

const AnimatedBarChart = () => (
  <div style={{ height: '300px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', padding: '0 1rem', position: 'relative' }}>
    <div style={{ position: 'absolute', inset: '0 1rem 2rem 1rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', zIndex: 0 }}>
      {[...Array(5)].map((_, i) => <div key={i} style={{ borderBottom: '1px dashed #e2e8f0', flex: 1 }}></div>)}
    </div>
    
    {[
      { label: 'Antibiotics', h1: '60%', h2: '80%' }, { label: 'Pain Relief', h1: '90%', h2: '50%' },
      { label: 'Vitamins', h1: '55%', h2: '70%' }, { label: 'Cold & Flu', h1: '40%', h2: '30%' },
      { label: 'Digestive', h1: '75%', h2: '65%' }
    ].map((item, i) => (
      <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', zIndex: 1, width: '15%' }}>
        <div style={{ display: 'flex', gap: '4px', width: '100%', alignItems: 'flex-end', height: '250px', justifyContent: 'center' }}>
          <div className="bar-animate" style={{ width: '40%', backgroundColor: '#0B2B26', height: item.h1, borderRadius: '4px 4px 0 0', opacity: 0 }}></div>
          <div className="bar-animate" style={{ width: '40%', backgroundColor: '#10b981', height: item.h2, borderRadius: '4px 4px 0 0', opacity: 0, animationDelay: '0.2s' }}></div>
        </div>
        <span style={{ fontSize: '0.8rem', color: '#64748b' }}>{item.label}</span>
      </div>
    ))}
    <style>{`
      .bar-animate { animation: growBar 1s ease-out forwards; transform-origin: bottom; }
      @keyframes growBar { from { transform: scaleY(0); opacity: 0; } to { transform: scaleY(1); opacity: 1; } }
    `}</style>
  </div>
);

const StatCard = ({ title, value, subtext, icon, bg, color }) => (
  <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
    <div>
      <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{title}</p>
      <h3 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#0f172a', margin: 0 }}>{value}</h3>
      <p style={{ fontSize: '0.8rem', color: '#10b981', marginTop: '0.5rem' }}>{subtext}</p>
    </div>
    <div style={{ width: '50px', height: '50px', borderRadius: '12px', backgroundColor: bg, color: color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {icon}
    </div>
  </div>
);

export default MonthlyOrders;