import React, { useState } from 'react';
import { User, Mail, Phone, Save, Edit2, Camera, Package, Calendar } from 'lucide-react';
import { THEME } from '../theme';

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  
  // Mock User Data
  const [formData, setFormData] = useState({
    name: 'John Doe',
    email: 'johndoe@example.com',
    phone: '+91 98765 43210',
    memberSince: 'Aug 2023',
    totalOrders: 12
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setIsEditing(false);
    setTimeout(() => alert('Profile Updated Successfully!'), 300);
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#f8fafc', 
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      paddingBottom: '4rem'
    }}>
      
      {/* 1. Header Banner (Updated to Light Green Gradient) */}
      <div style={{ 
        height: '200px', 
        backgroundImage: 'linear-gradient(to right bottom, rgba(218, 241, 206, 1), rgb(218, 241, 206))',
        position: 'relative',
        borderBottom: '1px solid #e2e8f0'
      }}></div>

      {/* 2. Main Content Container */}
      <div style={{ 
        maxWidth: '700px', // Reduced width slightly for better focus
        margin: '-80px auto 0', // Pull up over the banner
        padding: '0 1.5rem',
        position: 'relative',
        zIndex: 10
      }}>
        
        {/* Profile Card */}
        <div style={{ 
          backgroundColor: 'white', 
          borderRadius: '1.5rem', 
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
          padding: '2rem',
          position: 'relative'
        }}>

          {/* Avatar Section */}
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            marginTop: '-5rem', 
            marginBottom: '2rem'
          }}>
            <div style={{ position: 'relative' }}>
              <div style={{ 
                width: '120px', 
                height: '120px', 
                borderRadius: '50%', 
                border: '4px solid white', 
                backgroundColor: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#64748b',
                boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                overflow: 'hidden'
              }}>
                {/* Placeholder Avatar Image or Icon */}
                <div style={{ width: '100%', height: '100%', backgroundColor: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                   <User size={60} color="#94a3b8" />
                </div>
              </div>
              
              <button style={{ 
                position: 'absolute', 
                bottom: '5px', 
                right: '5px', 
                backgroundColor: THEME.primary, 
                color: 'white', 
                border: '3px solid white', 
                borderRadius: '50%', 
                width: '36px', 
                height: '36px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}>
                <Camera size={16} />
              </button>
            </div>
            
            <h1 style={{ marginTop: '1rem', fontSize: '1.75rem', fontWeight: 'bold', color: '#0f172a' }}>
              {formData.name}
            </h1>
            <p style={{ color: '#64748b', margin: '0.25rem 0 0 0' }}>{formData.email}</p>
          </div>

          {/* Stats Row */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center',
            gap: '3rem', 
            marginBottom: '2.5rem',
            borderTop: '1px solid #f1f5f9',
            borderBottom: '1px solid #f1f5f9',
            padding: '1.5rem 0'
          }}>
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

          {/* Edit Button Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#334155', margin: 0 }}>Personal Information</h2>
            <button 
              onClick={() => setIsEditing(!isEditing)}
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.5rem', 
                background: isEditing ? '#fee2e2' : '#f0fdf4', 
                color: isEditing ? '#dc2626' : '#16a34a', 
                border: 'none', 
                padding: '0.5rem 1rem', 
                borderRadius: '9999px',
                fontWeight: '600', 
                fontSize: '0.9rem',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              {isEditing ? 'Cancel' : <><Edit2 size={16} /> Edit Profile</>}
            </button>
          </div>

          {/* Form - FIXED: Used Flex Column to prevent overlapping */}
          <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            {/* Name Field */}
            <div>
              <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '600', color: '#64748b', marginBottom: '0.5rem' }}>Full Name</label>
              <div style={{ position: 'relative' }}>
                <User size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                <input 
                  type="text" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleChange}
                  disabled={!isEditing}
                  style={{
                    width: '100%',
                    padding: '0.875rem 1rem 0.875rem 2.75rem', // Increased padding
                    borderRadius: '0.75rem',
                    border: isEditing ? `1px solid ${THEME.primary}` : '1px solid #e2e8f0',
                    backgroundColor: isEditing ? 'white' : '#f8fafc',
                    color: '#1e293b',
                    fontSize: '1rem',
                    outline: 'none',
                    fontFamily: 'inherit',
                    transition: 'all 0.2s',
                    boxSizing: 'border-box' // Ensures padding doesn't affect width
                  }}
                />
              </div>
            </div>

            {/* Email Field */}
            <div>
              <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '600', color: '#64748b', marginBottom: '0.5rem' }}>Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                <input 
                  type="email" 
                  name="email" 
                  value={formData.email} 
                  disabled={true} 
                  style={{
                    width: '100%',
                    padding: '0.875rem 1rem 0.875rem 2.75rem',
                    borderRadius: '0.75rem',
                    border: '1px solid #e2e8f0',
                    backgroundColor: '#f1f5f9',
                    color: '#94a3b8',
                    fontSize: '1rem',
                    outline: 'none',
                    fontFamily: 'inherit',
                    cursor: 'not-allowed',
                    boxSizing: 'border-box'
                  }}
                />
              </div>
            </div>

            {/* Phone Field */}
            <div>
              <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '600', color: '#64748b', marginBottom: '0.5rem' }}>Phone Number</label>
              <div style={{ position: 'relative' }}>
                <Phone size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                <input 
                  type="tel" 
                  name="phone" 
                  value={formData.phone} 
                  onChange={handleChange}
                  disabled={!isEditing}
                  style={{
                    width: '100%',
                    padding: '0.875rem 1rem 0.875rem 2.75rem',
                    borderRadius: '0.75rem',
                    border: isEditing ? `1px solid ${THEME.primary}` : '1px solid #e2e8f0',
                    backgroundColor: isEditing ? 'white' : '#f8fafc',
                    color: '#1e293b',
                    fontSize: '1rem',
                    outline: 'none',
                    fontFamily: 'inherit',
                    transition: 'all 0.2s',
                    boxSizing: 'border-box'
                  }}
                />
              </div>
            </div>

            {/* Save Button */}
            {isEditing && (
              <div style={{ marginTop: '1rem' }}>
                <button 
                  type="submit" 
                  className="btn-animate"
                  style={{ 
                    width: '100%',
                    backgroundColor: THEME.primary, 
                    color: 'white', 
                    padding: '1rem', 
                    borderRadius: '0.75rem', 
                    border: 'none', 
                    fontWeight: '600', 
                    fontSize: '1.1rem',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: '0.75rem',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }}
                >
                  <Save size={20} /> Save Changes
                </button>
              </div>
            )}

          </form>

        </div>
      </div>
    </div>
  );
};

export default Profile;