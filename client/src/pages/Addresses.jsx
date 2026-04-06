import React, { useState, useEffect, useCallback } from 'react';
import { MapPin, Plus, Home, Briefcase, Trash2, Map } from 'lucide-react'; // Added 'Map' icon for empty state
import { useAuth } from '../context/AuthContext';
import { THEME } from '../theme';

const STATE_CITY_MAP = {
  "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Gandhinagar", "Bhavnagar"],
  "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Thane", "Nashik", "Aurangabad"],
  "Karnataka": ["Bengaluru", "Mysuru", "Mangaluru", "Hubballi", "Belagavi"],
  "Delhi": ["New Delhi", "North Delhi", "South Delhi", "Dwarka"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Salem", "Tiruchirappalli"],
  "Rajasthan": ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Bikaner"]
};

const STATES = Object.keys(STATE_CITY_MAP);

const Addresses = () => {
  const { userId } = useAuth();
  const [showAddForm, setShowAddForm] = useState(false);
  const [addresses, setAddresses] = useState([]);
  // NEW: Loading state to prevent "No address" from flashing before data arrives
  const [isLoading, setIsLoading] = useState(true); 

  const [newAddress, setNewAddress] = useState({
    type: 'Home',
    name: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    zip: ''
  });

  const [pincodeError, setPincodeError] = useState('');

  // --- 1. FETCH ADDRESSES ---
  const fetchAddresses = useCallback(async () => {
    if (!userId) return;
    setIsLoading(true); // Start loading
    try {
      const response = await fetch(`http://localhost:3000/api/addresses?userId=${userId}`);
      if (response.ok) {
        const data = await response.json();
        console.log("Fetched addresses:", data.addresses); // Debug log
        // If data.addresses is null or undefined, default to empty array
        setAddresses(data.addresses || []);
      } else {
        // If backend explicitly returns 404 or fails, assume empty
        setAddresses([]);
      }
    } catch (error) {
      console.error('Error fetching addresses:', error);
      setAddresses([]); // Fallback to empty on error
    } finally {
      setIsLoading(false); // Stop loading
    }
  }, [userId]);

  useEffect(() => {
    fetchAddresses();
  }, [fetchAddresses]);

  // --- HANDLERS ---
  const handleStateChange = (e) => {
    setNewAddress({
      ...newAddress,
      state: e.target.value,
      city: '' 
    });
  };

  const handlePincodeChange = (e) => {
    const val = e.target.value.replace(/\D/g, ''); 
    if (val.length <= 6) {
      setNewAddress({ ...newAddress, zip: val });
      setPincodeError(''); 
    }
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    if (!userId) return;

    if (newAddress.zip.length !== 6) {
      setPincodeError('Pincode must be exactly 6 digits.');
      return;
    }

    try {
      const response = await fetch(`http://localhost:3000/api/addresses/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, ...newAddress })
      });

      if (response.ok) {
        await fetchAddresses();
        setShowAddForm(false);
        setNewAddress({ type: 'Home', name: '', phone: '', street: '', city: '', state: '', zip: '' }); 
        setPincodeError('');
      }
    } catch (error) {
      console.error('Error adding address:', error);
    }
  };

  const removeAddress = async (id) => {
    if (!userId) return;
    try {
      const response = await fetch(`http://localhost:3000/api/addresses/${id}`, {
        method: 'POST', // or DELETE based on your flask setup
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId }) 
      });

      if (response.ok) {
        setAddresses(addresses.filter(addr => addr.id !== id));
      }
    } catch (error) {
      console.error('Error deleting address:', error);
    }
  };

  return (
    <div style={{ padding: '3rem clamp(1.25rem, 4vw, 2rem)', minHeight: '100vh', backgroundColor: '#f8fafc', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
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
            style={{ backgroundColor: THEME.primary, color: 'white', padding: '0.75rem 1.5rem', borderRadius: '9999px', border: 'none', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}
          >
            <Plus size={20} /> Add New Address
          </button>
        </div>

        {/* Add Address Form */}
        {showAddForm && (
          <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', marginBottom: '2rem', border: `1px solid ${THEME.primary}` }}>
            <h3 style={{ marginTop: 0, marginBottom: '1.5rem', color: '#334155' }}>Add New Address</h3>
            
            <form onSubmit={handleAddAddress} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '600', color: '#64748b', marginBottom: '0.5rem' }}>Full Name</label>
                <input required type="text" value={newAddress.name} onChange={e => setNewAddress({...newAddress, name: e.target.value})} placeholder="e.g. John Doe" style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', outline: 'none', boxSizing: 'border-box' }} />
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '600', color: '#64748b', marginBottom: '0.5rem' }}>Phone Number</label>
                <input required type="tel" value={newAddress.phone} onChange={e => setNewAddress({...newAddress, phone: e.target.value.replace(/\D/g, '').slice(0, 10)})} placeholder="10-digit mobile number" style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', outline: 'none', boxSizing: 'border-box' }} />
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '600', color: '#64748b', marginBottom: '0.5rem' }}>Street Address</label>
                <input required type="text" value={newAddress.street} onChange={e => setNewAddress({...newAddress, street: e.target.value})} placeholder="House No, Building, Street Area" style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', outline: 'none', boxSizing: 'border-box' }} />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '600', color: '#64748b', marginBottom: '0.5rem' }}>State</label>
                <select required value={newAddress.state} onChange={handleStateChange} style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', outline: 'none', boxSizing: 'border-box', backgroundColor: 'white', cursor: 'pointer' }}>
                  <option value="" disabled>Select State</option>
                  {STATES.map(state => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '600', color: '#64748b', marginBottom: '0.5rem' }}>City</label>
                <select required value={newAddress.city} onChange={e => setNewAddress({...newAddress, city: e.target.value})} disabled={!newAddress.state} style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', outline: 'none', boxSizing: 'border-box', backgroundColor: newAddress.state ? 'white' : '#f1f5f9', cursor: newAddress.state ? 'pointer' : 'not-allowed' }}>
                  <option value="" disabled>{newAddress.state ? 'Select City' : 'Select State First'}</option>
                  {newAddress.state && STATE_CITY_MAP[newAddress.state].map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '600', color: '#64748b', marginBottom: '0.5rem' }}>Pincode</label>
                <input required type="text" value={newAddress.zip} onChange={handlePincodeChange} placeholder="6-digit PIN" style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: pincodeError ? '1px solid #ef4444' : '1px solid #cbd5e1', outline: 'none', boxSizing: 'border-box' }} />
                {pincodeError && <span style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '0.25rem', display: 'block' }}>{pincodeError}</span>}
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '600', color: '#64748b', marginBottom: '0.5rem' }}>Address Type</label>
                <select value={newAddress.type} onChange={e => setNewAddress({...newAddress, type: e.target.value})} style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', outline: 'none', boxSizing: 'border-box', backgroundColor: 'white', cursor: 'pointer' }}>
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

        {/* LOADING STATE */}
        {isLoading ? (
          <div style={{ textAlign: 'center', padding: '4rem 0', color: '#64748b', fontSize: '1.1rem' }}>
            Loading addresses...
          </div>
        ) : (
          <>
            {/* EMPTY STATE (No Addresses Found) */}
            {addresses.length === 0 && !showAddForm ? (
              <div style={{ 
                backgroundColor: 'white', 
                textAlign: 'center', 
                padding: '4rem 2rem', 
                borderRadius: '1rem', 
                border: '1px dashed #cbd5e1',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '1rem'
              }}>
                <div style={{ backgroundColor: '#f1f5f9', padding: '1rem', borderRadius: '50%' }}>
                  <Map size={48} color="#94a3b8" />
                </div>
                <h3 style={{ margin: '0', color: '#334155', fontSize: '1.25rem' }}>No addresses found</h3>
                <p style={{ margin: '0', color: '#64748b' }}>You haven't added any delivery addresses yet.</p>
                <button 
                  onClick={() => setShowAddForm(true)}
                  style={{ marginTop: '1rem', backgroundColor: 'white', color: THEME.primary, padding: '0.5rem 1.5rem', borderRadius: '9999px', border: `1px solid ${THEME.primary}`, fontWeight: '600', cursor: 'pointer' }}
                >
                  Add Your First Address
                </button>
              </div>
            ) : (
              /* ADDRESS LIST (If Addresses Exist) */
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem' }}>
                {addresses.map(addr => (
                  <div key={addr.id} style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #e2e8f0', position: 'relative', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: '#f1f5f9', padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.8rem', fontWeight: '700', color: '#475569', textTransform: 'uppercase' }}>
                        {addr.type === 'Home' ? <Home size={14} /> : <Briefcase size={14} />}
                        {addr.type}
                      </div>
                      <button onClick={() => removeAddress(addr.id)} style={{ border: 'none', background: 'none', color: '#ef4444', cursor: 'pointer', padding: '0' }}>
                        <Trash2 size={18} />
                      </button>
                    </div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#1e293b', marginBottom: '0.25rem' }}>{addr.name}</h3>
                    <p style={{ margin: 0, color: '#64748b', lineHeight: '1.5', fontSize: '0.95rem' }}>
                      {addr.street}<br/>{addr.city}, {addr.state} - {addr.zip}
                    </p>
                    <p style={{ marginTop: '0.5rem', color: '#64748b', fontSize: '0.9rem', fontWeight: '500' }}>Phone: {addr.phone}</p>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

      </div>
    </div>
  );
};

export default Addresses;