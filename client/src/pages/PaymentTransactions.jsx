import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, ShoppingCart, Calendar, Package, 
  History, CreditCard, Truck, LogOut, Search, Download, 
  Wallet, CheckCircle, Clock, XCircle
} from 'lucide-react';

// --- Sidebar Component ---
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
const PaymentTransactions = () => {
  const navigate = useNavigate();
  useEffect(() => { if (!localStorage.getItem('adminAuth')) navigate('/admin-panel'); }, [navigate]);

  // Mock Data matching the screenshot
  const transactions = [
    { id: 'TXN-001', orderId: 'ORD-045', date: '2026-02-10', time: '09:15 AM', customer: 'Rajesh Kumar', amount: '1,250', method: 'UPI', status: 'Success', ref: 'UPI2026021098765' },
    { id: 'TXN-002', orderId: 'ORD-046', date: '2026-02-10', time: '10:30 AM', customer: 'Priya Sharma', amount: '450', method: 'Cash on Delivery', status: 'Pending', ref: '-' },
    { id: 'TXN-003', orderId: 'ORD-047', date: '2026-02-10', time: '11:45 AM', customer: 'Amit Patel', amount: '2,100', method: 'Credit Card', status: 'Success', ref: 'CC2026021087654' },
    { id: 'TXN-004', orderId: 'ORD-048', date: '2026-02-10', time: '08:30 AM', customer: 'Neha Singh', amount: '780', method: 'Debit Card', status: 'Success', ref: 'DC2026021076543' },
    { id: 'TXN-005', orderId: 'ORD-049', date: '2026-02-10', time: '12:20 PM', customer: 'Suresh Reddy', amount: '1,890', method: 'Cash on Delivery', status: 'Pending', ref: '-' },
    { id: 'TXN-006', orderId: 'ORD-044', date: '2026-02-09', time: '05:30 PM', customer: 'Anjali Verma', amount: '650', method: 'UPI', status: 'Success', ref: 'UPI2026020965432' },
    { id: 'TXN-007', orderId: 'ORD-043', date: '2026-02-09', time: '04:15 PM', customer: 'Vikram Singh', amount: '3,200', method: 'Net Banking', status: 'Success', ref: 'NB2026020954321' },
    { id: 'TXN-008', orderId: 'ORD-042', date: '2026-02-09', time: '03:00 PM', customer: 'Deepa Nair', amount: '320', method: 'UPI', status: 'Failed', ref: 'UPI2026020943210' },
    { id: 'TXN-009', orderId: 'ORD-041', date: '2026-02-09', time: '01:45 PM', customer: 'Rahul Mehta', amount: '1,450', method: 'Credit Card', status: 'Success', ref: 'CC2026020932109' },
    { id: 'TXN-010', orderId: 'ORD-040', date: '2026-02-09', time: '11:30 AM', customer: 'Kavita Das', amount: '890', method: 'Debit Card', status: 'Success', ref: 'DC2026020921098' },
  ];

  const getStatusBadge = (status) => {
    switch(status) {
      case 'Success': return <span style={{ backgroundColor: '#dcfce7', color: '#166534', padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.8rem', fontWeight: '600' }}>Success</span>;
      case 'Pending': return <span style={{ backgroundColor: '#ffedd5', color: '#ea580c', padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.8rem', fontWeight: '600' }}>Pending</span>;
      case 'Failed': return <span style={{ backgroundColor: '#fee2e2', color: '#991b1b', padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.8rem', fontWeight: '600' }}>Failed</span>;
      default: return null;
    }
  };

  const getMethodIcon = (method) => {
    if (method.includes('Card')) return <CreditCard size={16} />;
    if (method.includes('Cash')) return <Wallet size={16} />;
    return <CreditCard size={16} />; // Default
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: "'Plus Jakarta Sans', sans-serif", backgroundColor: '#f0fdf4' }}>
      <Sidebar activePage="Payment Transactions" />
      <main className="admin-main" style={{ marginLeft: '260px', flex: 1, padding: '2rem', maxWidth: '1600px' }}>
        
        {/* Header Profile */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '2rem' }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ textAlign: 'right' }}><div style={{ fontWeight: '600' }}>Admin User</div><div style={{ fontSize: '0.85rem', color: '#64748b' }}>admin@medicare.com</div></div>
              <div style={{ width: '40px', height: '40px', backgroundColor: '#0B2B26', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>A</div>
           </div>
        </div>

        {/* Page Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#0f172a', margin: '0 0 0.5rem 0' }}>Payment Transactions</h1>
            <p style={{ color: '#64748b', margin: 0 }}>Monitor all payment activities</p>
          </div>
          <button style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', padding: '0.6rem 1rem', borderRadius: '0.5rem', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Download size={18} /> Export Report
          </button>
        </div>

        {/* Stats Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
          <StatCard title="Total Transactions" value="10" icon={<CreditCard />} bg="#eff6ff" color="#3b82f6" />
          <StatCard title="Total Amount" value="₹10,320" icon={<span>₹</span>} bg="#ecfdf5" color="#10b981" />
          <StatCard title="Successful" value="7" icon={<CheckCircle />} bg="#f0fdf4" color="#16a34a" />
          <StatCard title="Pending" value="2" icon={<Clock />} bg="#fff7ed" color="#ea580c" />
        </div>

        {/* Search & Filters */}
        <div style={{ backgroundColor: 'white', padding: '1rem', borderRadius: '1rem', display: 'flex', gap: '1rem', marginBottom: '2rem', alignItems: 'center' }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            <input type="text" placeholder="Search by transaction ID, order ID, customer..." style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 3rem', borderRadius: '0.5rem', border: '1px solid #f1f5f9', outline: 'none' }} />
          </div>
          <select style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #f1f5f9', color: '#475569', minWidth: '150px' }}>
            <option>Status</option>
            <option>Success</option>
            <option>Pending</option>
            <option>Failed</option>
          </select>
          <select style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #f1f5f9', color: '#475569', minWidth: '180px' }}>
            <option>Payment Method</option>
            <option>UPI</option>
            <option>Card</option>
            <option>COD</option>
          </select>
        </div>

        {/* Transactions Table */}
        <div style={{ backgroundColor: 'white', borderRadius: '1rem', overflowX: 'auto', overflowY: 'hidden', border: '1px solid #e2e8f0' }}>
          <div style={{ padding: '1.5rem', borderBottom: '1px solid #f1f5f9' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#0f172a', margin: 0 }}>Transaction History</h3>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ backgroundColor: '#f8fafc', color: '#475569', fontSize: '0.9rem' }}>
                <th style={{ padding: '1rem' }}>Transaction ID</th>
                <th style={{ padding: '1rem' }}>Order ID</th>
                <th style={{ padding: '1rem' }}>Date & Time</th>
                <th style={{ padding: '1rem' }}>Customer</th>
                <th style={{ padding: '1rem' }}>Amount</th>
                <th style={{ padding: '1rem' }}>Method</th>
                <th style={{ padding: '1rem' }}>Status</th>
                <th style={{ padding: '1rem' }}>Reference</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((txn, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '1rem', fontWeight: '600', color: '#0f172a' }}>{txn.id}</td>
                  <td style={{ padding: '1rem', color: '#334155' }}>{txn.orderId}</td>
                  <td style={{ padding: '1rem', color: '#64748b', fontSize: '0.85rem' }}>
                    <div>{txn.date}</div>
                    <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{txn.time}</div>
                  </td>
                  <td style={{ padding: '1rem', color: '#334155' }}>{txn.customer}</td>
                  <td style={{ padding: '1rem', fontWeight: '600' }}>₹{txn.amount}</td>
                  <td style={{ padding: '1rem', color: '#334155', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {getMethodIcon(txn.method)} {txn.method}
                  </td>
                  <td style={{ padding: '1rem' }}>{getStatusBadge(txn.status)}</td>
                  <td style={{ padding: '1rem', color: '#64748b', fontSize: '0.9rem' }}>{txn.ref}</td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {/* Pagination */}
          <div style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f1f5f9', color: '#64748b', fontSize: '0.9rem' }}>
            <span>Showing 1 to 10 of 245 transactions</span>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button style={{ padding: '0.4rem 0.8rem', border: '1px solid #e2e8f0', borderRadius: '0.4rem', backgroundColor: 'white', cursor: 'pointer' }}>Previous</button>
              <button style={{ padding: '0.4rem 0.8rem', border: '1px solid #0B2B26', borderRadius: '0.4rem', backgroundColor: '#0B2B26', color: 'white' }}>1</button>
              <button style={{ padding: '0.4rem 0.8rem', border: '1px solid #0B2B26', borderRadius: '0.4rem', backgroundColor: '#0B2B26', color: 'white' }}>2</button>
              <button style={{ padding: '0.4rem 0.8rem', border: '1px solid #e2e8f0', borderRadius: '0.4rem', backgroundColor: 'white', cursor: 'pointer' }}>3</button>
              <button style={{ padding: '0.4rem 0.8rem', border: '1px solid #e2e8f0', borderRadius: '0.4rem', backgroundColor: 'white', cursor: 'pointer' }}>Next</button>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
};

// --- Helper Stats Card ---
const StatCard = ({ title, value, icon, bg, color }) => (
  <div style={{ backgroundColor: '#fafffb', padding: '1.5rem', borderRadius: '0.75rem', border: '1px solid #dcfce7', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
    <div>
      <p style={{ color: '#64748b', fontSize: '0.85rem', marginBottom: '0.5rem' }}>{title}</p>
      <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#0f172a', margin: 0 }}>{value}</h3>
    </div>
    <div style={{ width: '45px', height: '45px', borderRadius: '10px', backgroundColor: bg, color: color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {icon}
    </div>
  </div>
);

export default PaymentTransactions;