import React, { useState, useEffect, useCallback } from 'react';
import { User, Mail, Phone, Save, Edit2, Package, Calendar, CheckCircle } from 'lucide-react'; 
import { useAuth } from '../context/AuthContext'; 
import { THEME } from '../theme';

// Helper function to format "YYYY-MM-DD" to "Month YYYY"
const formatMemberSince = (dateString) => {
  if (!dateString || dateString === 'New Member') return 'New Member';
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  } catch (e) {
    return dateString;
  }
};

const Profile = () => {
  const { userId } = useAuth(); 
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  const [toast, setToast] = useState({ show: false, message: '', isError: false });
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    memberSince: '',
    totalOrders: 0,
    image: ''
  });

  const [originalData, setOriginalData] = useState({});

  const showToastMessage = (message, isError = false) => {
    setToast({ show: true, message, isError });
    setTimeout(() => setToast({ show: false, message: '', isError: false }), 3000);
  };

  // --- 1. FETCH PROFILE DATA FROM FLASK ---
  const fetchProfile = useCallback(async () => {
    if (!userId) return;
    setIsLoading(true);
    
    try {
      const response = await fetch(`http://localhost:3000/api/profile?userId=${userId}`);
      
      if (response.ok) {
        const data = await response.json();
        const profileInfo = data.profile || {};
        
        const profileData = {
          name: profileInfo.name || '',
          email: profileInfo.email || '',
          phone: profileInfo.phone || '',
          memberSince: formatMemberSince(profileInfo.memberSince), 
          totalOrders: profileInfo.totalOrders || 0,
        };
        
        setFormData(profileData);
        setOriginalData(profileData); 
      } else {
        console.error("Failed to load profile data");
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  // --- HANDLERS ---
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const toggleEdit = () => {
    if (isEditing) {
      setFormData(originalData); 
    }
    setIsEditing(!isEditing);
  };

  // --- 2. SAVE PROFILE DATA TO FLASK ---
  const handleSave = async (e) => {
    e.preventDefault();
    if (!userId) return;

    try {
      const response = await fetch(`http://localhost:3000/api/profile/update`, {
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: userId,
          name: formData.name,
          phone: formData.phone
        })
      });

      if (response.ok) {
        // FIX: Re-fetch the absolute latest data from the backend!
        await fetchProfile(); 
        
        setIsEditing(false);
        showToastMessage('Profile Updated Successfully!');
      } else {
        showToastMessage('Failed to update profile. Please try again.', true);
      }
    } catch (error) {
      console.error('Error saving profile:', error);
      showToastMessage('An error occurred while saving.', true);
    }
  };

  if (isLoading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#f8fafc' }}>
        <p style={{ color: '#64748b', fontSize: '1.2rem', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Loading Profile...</p>
      </div>
    );
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#f8fafc', 
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      padding: '0 0 4rem 0',
      position: 'relative'
    }}>
      
      <style>{`
        @keyframes slideUpFade { 
          from { opacity: 0; transform: translate(-50%, 20px); } 
          to { opacity: 1; transform: translate(-50%, 0); } 
        }
      `}</style>

      <div style={{ 
        height: '180px', 
        backgroundImage: 'linear-gradient(to right bottom, rgba(218, 241, 206, 1), rgb(218, 241, 206))',
        position: 'relative',
        borderBottom: '1px solid #e2e8f0'
      }}></div>

      <div style={{ maxWidth: '700px', margin: '-80px auto 0', padding: '0 1.25rem', position: 'relative', zIndex: 10, boxSizing: 'border-box' }}>
        
        <div style={{ backgroundColor: 'white', borderRadius: '1.5rem', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)', padding: '2rem', position: 'relative' }}>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '-5rem', marginBottom: '2rem' }}>
            <div style={{ position: 'relative' }}>
              <div style={{ 
                width: '120px', height: '120px', borderRadius: '50%', border: '4px solid white', 
                backgroundColor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', 
                color: '#64748b', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', overflow: 'hidden'
              }}>
                <div style={{ width: '100%', height: '100%', backgroundColor: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                   {formData.image ? (
                     <img 
                       src={formData.image.startsWith('data:image') ? formData.image : `data:image/jpeg;base64,${formData.image}`} 
                       alt="Profile" 
                       style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                       onError={(e) => { e.target.onerror = null; e.target.style.display = 'none'; }} 
                     />
                   ) : (
                     <User size={60} color="#94a3b8" />
                   )}
                </div>
              </div>
            </div>
            
            <h1 style={{ marginTop: '1rem', fontSize: '1.75rem', fontWeight: 'bold', color: '#0f172a' }}>
              {formData.name || 'User'}
            </h1>
            <p style={{ color: '#64748b', margin: '0.25rem 0 0 0' }}>{formData.email}</p>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', marginBottom: '2.5rem', borderTop: '1px solid #f1f5f9', borderBottom: '1px solid #f1f5f9', padding: '1.5rem 0' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: '#64748b', marginBottom: '0.25rem' }}>
                <Package size={18} />
                <span style={{ fontSize: '0.9rem' }}>Total Orders</span>
              </div>
              <span style={{ fontSize: '1.25rem', fontWeight: '700', color: THEME.primary }}>{formData.totalOrders}</span>
            </div>
            <div style={{ width: '1px', backgroundColor: '#f1f5f9' }}></div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: '#64748b', marginBottom: '0.25rem' }}>
                <Calendar size={18} />
                <span style={{ fontSize: '0.9rem' }}>Member Since</span>
              </div>
              <span style={{ fontSize: '1.25rem', fontWeight: '700', color: THEME.primary }}>{formData.memberSince}</span>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#334155', margin: 0 }}>Personal Information</h2>
            <button 
              onClick={toggleEdit}
              type="button"
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: isEditing ? '#fee2e2' : '#f0fdf4', color: isEditing ? '#dc2626' : '#16a34a', border: 'none', padding: '0.5rem 1rem', borderRadius: '9999px', fontWeight: '600', fontSize: '0.9rem', cursor: 'pointer', transition: 'all 0.2s' }}
            >
              {isEditing ? 'Cancel' : <><Edit2 size={16} /> Edit Profile</>}
            </button>
          </div>

          <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '600', color: '#64748b', marginBottom: '0.5rem' }}>Full Name</label>
              <div style={{ position: 'relative' }}>
                <User size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                <input type="text" name="name" value={formData.name} onChange={handleChange} disabled={!isEditing} style={{ width: '100%', padding: '0.875rem 1rem 0.875rem 2.75rem', borderRadius: '0.75rem', border: isEditing ? `1px solid ${THEME.primary}` : '1px solid #e2e8f0', backgroundColor: isEditing ? 'white' : '#f8fafc', color: '#1e293b', fontSize: '1rem', outline: 'none', fontFamily: 'inherit', transition: 'all 0.2s', boxSizing: 'border-box' }} />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '600', color: '#64748b', marginBottom: '0.5rem' }}>Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                <input type="email" name="email" value={formData.email} disabled={true} style={{ width: '100%', padding: '0.875rem 1rem 0.875rem 2.75rem', borderRadius: '0.75rem', border: '1px solid #e2e8f0', backgroundColor: '#f1f5f9', color: '#94a3b8', fontSize: '1rem', outline: 'none', fontFamily: 'inherit', cursor: 'not-allowed', boxSizing: 'border-box' }} />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '600', color: '#64748b', marginBottom: '0.5rem' }}>Phone Number</label>
              <div style={{ position: 'relative' }}>
                <Phone size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} disabled={!isEditing} style={{ width: '100%', padding: '0.875rem 1rem 0.875rem 2.75rem', borderRadius: '0.75rem', border: isEditing ? `1px solid ${THEME.primary}` : '1px solid #e2e8f0', backgroundColor: isEditing ? 'white' : '#f8fafc', color: '#1e293b', fontSize: '1rem', outline: 'none', fontFamily: 'inherit', transition: 'all 0.2s', boxSizing: 'border-box' }} />
              </div>
            </div>

            {isEditing && (
              <div style={{ marginTop: '1rem' }}>
                <button type="submit" className="btn-animate" style={{ width: '100%', backgroundColor: THEME.primary, color: 'white', padding: '1rem', borderRadius: '0.75rem', border: 'none', fontWeight: '600', fontSize: '1.1rem', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.75rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                  <Save size={20} /> Save Changes
                </button>
              </div>
            )}

          </form>
        </div>
      </div>

      {toast.show && (
        <div style={{ 
          position: 'fixed', 
          bottom: '2rem', 
          left: '50%', 
          transform: 'translateX(-50%)', 
          backgroundColor: toast.isError ? '#ef4444' : '#166534', 
          color: 'white', 
          padding: '1rem 2rem', 
          borderRadius: '9999px', 
          fontWeight: '600', 
          fontSize: '1rem', 
          boxShadow: '0 10px 15px rgba(0,0,0,0.1)', 
          zIndex: 99999, 
          animation: 'slideUpFade 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards', 
          display: 'flex', 
          alignItems: 'center', 
          gap: '0.75rem', 
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          whiteSpace: 'nowrap'
        }}>
          <CheckCircle size={20} /> {toast.message}
        </div>
      )}
      
    </div>
  );
};

export default Profile;