import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, ShoppingCart, Calendar, Package, 
  History, CreditCard, Truck, LogOut, Search, Plus, Edit, FolderPlus, AlertTriangle, TrendingDown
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

const StockManagement = () => {
  const navigate = useNavigate();
  useEffect(() => {
    if (!localStorage.getItem('adminAuth')) navigate('/admin-panel');
  }, [navigate]);

  // FULL MOCK DATA (Preserved)
  const inventory = [
    { name: 'Paracetamol 500mg', brand: 'PharmaCorp', sku: 'MED-001', category: 'Pain Relief', stock: 450, min: 200, max: 1000, price: 50, expiry: '2026-12-15' },
    { name: 'Vitamin D3', brand: 'HealthPlus', sku: 'MED-002', category: 'Vitamins', stock: 89, min: 100, max: 500, price: 350, expiry: '2027-03-20' },
    { name: 'Azithromycin 500mg', brand: 'MediSupply', sku: 'MED-003', category: 'Antibiotics', stock: 234, min: 150, max: 800, price: 180, expiry: '2026-08-30' },
    { name: 'Omeprazole 20mg', brand: 'PharmaCorp', sku: 'MED-004', category: 'Digestive', stock: 45, min: 100, max: 600, price: 120, expiry: '2026-11-10' },
    { name: 'Crocin Advance', brand: 'HealthPlus', sku: 'MED-005', category: 'Pain Relief', stock: 12, min: 50, max: 400, price: 45, expiry: '2026-06-25' },
    { name: 'Cetrizine 10mg', brand: 'MediSupply', sku: 'MED-006', category: 'Allergy', stock: 5, min: 80, max: 500, price: 80, expiry: '2026-09-18' },
    { name: 'Amoxicillin 250mg', brand: 'PharmaCorp', sku: 'MED-007', category: 'Antibiotics', stock: 567, min: 200, max: 1000, price: 95, expiry: '2027-01-05' },
    { name: 'Dolo 650', brand: 'HealthPlus', sku: 'MED-008', category: 'Pain Relief', stock: 78, min: 100, max: 700, price: 30, expiry: '2026-10-12' },
  ];

  const getStockStatus = (stock, min) => {
    if (stock <= 10) return { label: 'Critical', color: '#ef4444', bg: '#fecaca' };
    if (stock < min) return { label: 'Low Stock', color: '#f97316', bg: '#ffedd5' };
    return { label: 'In Stock', color: '#10b981', bg: '#dcfce7' };
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: "'Plus Jakarta Sans', sans-serif", backgroundColor: '#f0fdf4' }}>
      <Sidebar activePage="Stock Management" />
      <main className="admin-main" style={{ marginLeft: '260px', flex: 1, padding: '1.5rem clamp(1.25rem, 4vw, 2rem)', maxWidth: '1600px' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '2rem' }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ textAlign: 'right' }}><div style={{ fontWeight: '600' }}>Admin User</div></div>
              <div style={{ width: '40px', height: '40px', backgroundColor: '#0B2B26', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>A</div>
           </div>
        </div>
        
        {/* Title & Add Button */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#0f172a', margin: '0 0 0.5rem 0' }}>Stock Management</h1>
            <p style={{ color: '#64748b', margin: 0 }}>Monitor and manage medicine inventory</p>
          </div>
          <button style={{ 
            backgroundColor: '#0B2B26', color: 'white', border: 'none', padding: '0.75rem 1.5rem', 
            borderRadius: '0.5rem', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' 
          }}>
            <Plus size={18} /> Add New Item
          </button>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          <StatCard title="Total Items" value="8" icon={<Package />} bg="#eff6ff" color="#3b82f6" />
          <StatCard title="Low Stock" value="5" icon={<TrendingDown />} bg="#fff7ed" color="#f97316" />
          <StatCard title="Critical Items" value="2" icon={<AlertTriangle />} bg="#fef2f2" color="#ef4444" />
          <StatCard title="Total Value" value="₹158,315" icon={<FolderPlus />} bg="#ecfdf5" color="#10b981" />
        </div>

        {/* Search */}
        <div style={{ backgroundColor: 'white', padding: '1rem', borderRadius: '1rem', marginBottom: '2rem', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Search size={20} color="#94a3b8" style={{ marginLeft: '0.5rem' }} />
          <input 
            type="text" 
            placeholder="Search by product name, SKU, or category..." 
            style={{ flex: 1, border: 'none', outline: 'none', fontSize: '1rem', color: '#334155' }} 
          />
        </div>

        {/* Inventory Table */}
        <div style={{ backgroundColor: 'white', borderRadius: '1rem', border: '1px solid #e2e8f0', overflowX: 'auto', overflowY: 'hidden' }}>
          <div style={{ padding: '1.5rem', borderBottom: '1px solid #f1f5f9' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#0f172a', margin: 0 }}>Inventory List</h3>
          </div>
          
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left', backgroundColor: '#f8fafc', color: '#475569', fontSize: '0.9rem', borderBottom: '1px solid #e2e8f0' }}>
                <th style={{ padding: '1rem 1.5rem' }}>Product</th>
                <th style={{ padding: '1rem' }}>SKU</th>
                <th style={{ padding: '1rem' }}>Category</th>
                <th style={{ padding: '1rem', width: '200px' }}>Stock Level</th>
                <th style={{ padding: '1rem' }}>Price</th>
                <th style={{ padding: '1rem' }}>Expiry Date</th>
                <th style={{ padding: '1rem' }}>Status</th>
                <th style={{ padding: '1rem', textAlign: 'center' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map((item, idx) => {
                const status = getStockStatus(item.stock, item.min);
                const percentage = Math.min((item.stock / item.max) * 100, 100);
                const barColor = status.label === 'Critical' ? '#ef4444' : status.label === 'Low Stock' ? '#f97316' : '#10b981';

                return (
                  <tr key={idx} style={{ borderBottom: '1px solid #f8fafc' }}>
                    <td style={{ padding: '1rem 1.5rem' }}>
                      <div style={{ fontWeight: '600', color: '#0f172a' }}>{item.name}</div>
                      <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{item.brand}</div>
                    </td>
                    <td style={{ padding: '1rem', color: '#334155' }}>{item.sku}</td>
                    <td style={{ padding: '1rem', color: '#334155' }}>{item.category}</td>
                    <td style={{ padding: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.25rem' }}>
                        <span>{item.stock} units</span>
                      </div>
                      <div style={{ width: '100%', height: '6px', backgroundColor: '#e2e8f0', borderRadius: '9999px', overflow: 'hidden' }}>
                        <div style={{ width: `${percentage}%`, height: '100%', backgroundColor: barColor, borderRadius: '9999px' }}></div>
                      </div>
                      <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '0.25rem' }}>Min: {item.min} | Max: {item.max}</div>
                    </td>
                    <td style={{ padding: '1rem', color: '#0f172a' }}>₹{item.price}</td>
                    <td style={{ padding: '1rem', color: '#334155' }}>{item.expiry}</td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{ 
                        padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.8rem', fontWeight: '600',
                        backgroundColor: status.bg, color: status.color, whiteSpace: 'nowrap'
                      }}>
                        {status.label}
                      </span>
                    </td>
                    <td style={{ padding: '1rem', textAlign: 'center' }}>
                      <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem' }}>
                        <button style={{ border: '1px solid #e2e8f0', background: 'white', padding: '0.4rem', borderRadius: '0.4rem', cursor: 'pointer', color: '#334155' }}><Edit size={16} /></button>
                        <button style={{ border: '1px solid #e2e8f0', background: 'white', padding: '0.4rem', borderRadius: '0.4rem', cursor: 'pointer', color: '#334155' }}><Plus size={16} /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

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

export default StockManagement;