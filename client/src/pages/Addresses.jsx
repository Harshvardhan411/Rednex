import React, { useState } from 'react';
import { MapPin, Plus, Home, Briefcase, Trash2 } from 'lucide-react';
import { THEME } from '../theme';

const Addresses = () => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [addresses, setAddresses] = useState([
    {
      id: 1,
      type: 'Home',
      name: 'John Doe',
      street: 'B-404, Rednex Heights, Near Pharma Square',
      city: 'Ahmedabad',
      state: 'Gujarat',
      zip: '380001',
      phone: '+91 98765 43210'
    },
    {
      id: 2,
      type: 'Work',
      name: 'John Doe',
      street: '101, Tech Park, SG Highway',
      city: 'Ahmedabad',
      state: 'Gujarat',
      zip: '380054',
      phone: '+91 98765 43210'
    }
  ]);

  const [newAddress, setNewAddress] = useState({
    type: 'Home',
    street: '',
    city: '',
    state: '',
    zip: ''
  });

  const handleAddAddress = (e) => {
    e.preventDefault();
    const address = {
      id: Date.now(),
      name: 'John Doe', // Assuming user name from context
      phone: '+91 98765 43210',
      ...newAddress
    };
    setAddresses([...addresses, address]);
    setShowAddForm(false);
    setNewAddress({ type: 'Home', street: '', city: '', state: '', zip: '' }); // Reset
  };

  const removeAddress = (id) => {
    setAddresses(addresses.filter(addr => addr.id !== id));
  };

  return (
    <div style={{ 
      padding: '3rem clamp(1.25rem, 4vw, 2rem)', 
      minHeight: '100vh', 
      backgroundColor: '#f8fafc', 
      fontFamily: "'Plus Jakarta Sans', sans-serif" 
    }}>
      
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <MapPin size={32} color={THEME.primary} />
            <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#0f172a', margin: 0 }}>My Addresses</h1>
          </div>
          <button 
            onClick={() => setShowAddForm(!showAddForm)}
            className="btn-animate"
            style={{ 
              backgroundColor: THEME.primary, 
              color: 'white', 
              padding: '0.75rem 1.5rem', 
              borderRadius: '9999px', 
              border: 'none', 
              fontWeight: '600', 
              cursor: 'pointer',
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}
          >
            <Plus size={20} /> Add New Address
          </button>
        </div>

        {/* Add Address Form */}
        {showAddForm && (
          <div style={{ 
            backgroundColor: 'white', 
            padding: '2rem', 
            borderRadius: '1rem', 
            boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
            marginBottom: '2rem',
            border: `1px solid ${THEME.primary}`
          }}>
            <h3 style={{ marginTop: 0, marginBottom: '1.5rem', color: '#334155' }}>Add New Address</h3>
            <form onSubmit={handleAddAddress} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '600', color: '#64748b', marginBottom: '0.5rem' }}>Street Address</label>
                <input 
                  required
                  type="text" 
                  value={newAddress.street}
                  onChange={e => setNewAddress({...newAddress, street: e.target.value})}
                  placeholder="House No, Building, Street Area"
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', outline: 'none', boxSizing: 'border-box' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '600', color: '#64748b', marginBottom: '0.5rem' }}>City</label>
                <input 
                  required
                  type="text" 
                  value={newAddress.city}
                  onChange={e => setNewAddress({...newAddress, city: e.target.value})}
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', outline: 'none', boxSizing: 'border-box' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '600', color: '#64748b', marginBottom: '0.5rem' }}>State</label>
                <input 
                  required
                  type="text" 
                  value={newAddress.state}
                  onChange={e => setNewAddress({...newAddress, state: e.target.value})}
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', outline: 'none', boxSizing: 'border-box' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '600', color: '#64748b', marginBottom: '0.5rem' }}>Pincode</label>
                <input 
                  required
                  type="text" 
                  value={newAddress.zip}
                  onChange={e => setNewAddress({...newAddress, zip: e.target.value})}
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', outline: 'none', boxSizing: 'border-box' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '600', color: '#64748b', marginBottom: '0.5rem' }}>Address Type</label>
                <select 
                  value={newAddress.type}
                  onChange={e => setNewAddress({...newAddress, type: e.target.value})}
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', outline: 'none', boxSizing: 'border-box' }}
                >
                  <option value="Home">Home</option>
                  <option value="Work">Work</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button type="submit" style={{ flex: 1, backgroundColor: THEME.primary, color: 'white', padding: '0.75rem', borderRadius: '0.5rem', border: 'none', fontWeight: '600', cursor: 'pointer' }}>Save Address</button>
                <button type="button" onClick={() => setShowAddForm(false)} style={{ flex: 1, backgroundColor: 'white', color: '#64748b', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', fontWeight: '600', cursor: 'pointer' }}>Cancel</button>
              </div>

            </form>
          </div>
        )}

        {/* Address List */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem' }}>
          {addresses.map(addr => (
            <div key={addr.id} style={{ 
              backgroundColor: 'white', 
              padding: '1.5rem', 
              borderRadius: '1rem', 
              border: '1px solid #e2e8f0',
              position: 'relative',
              boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem', 
                  backgroundColor: '#f1f5f9', 
                  padding: '0.25rem 0.75rem', 
                  borderRadius: '9999px',
                  fontSize: '0.8rem',
                  fontWeight: '700',
                  color: '#475569',
                  textTransform: 'uppercase'
                }}>
                  {addr.type === 'Home' ? <Home size={14} /> : <Briefcase size={14} />}
                  {addr.type}
                </div>
                <button 
                  onClick={() => removeAddress(addr.id)} 
                  style={{ border: 'none', background: 'none', color: '#ef4444', cursor: 'pointer', padding: '0' }}
                >
                  <Trash2 size={18} />
                </button>
              </div>

              <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#1e293b', marginBottom: '0.25rem' }}>{addr.name}</h3>
              <p style={{ margin: 0, color: '#64748b', lineHeight: '1.5', fontSize: '0.95rem' }}>
                {addr.street}<br/>
                {addr.city}, {addr.state} - {addr.zip}
              </p>
              <p style={{ marginTop: '0.5rem', color: '#64748b', fontSize: '0.9rem', fontWeight: '500' }}>
                Phone: {addr.phone}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Addresses;