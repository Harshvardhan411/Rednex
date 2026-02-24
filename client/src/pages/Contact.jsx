import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { THEME } from '../theme';

const Contact = () => {
  const cardStyle = {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '1rem',
    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    gap: '1rem',
    flex: 1,
    minWidth: '250px'
  };

  const iconContainerStyle = {
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    backgroundColor: '#f0fdf4',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: THEME.primary
  };

  return (
    <div style={{ padding: '3rem clamp(1.25rem, 4vw, 2rem)', minHeight: '100vh', backgroundColor: '#f8fafc', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: 'bold', color: 'rgb(11, 43, 38)', marginBottom: '1rem' }}>Contact Us</h1>
          <p style={{ fontSize: '1.1rem', color: '#64748b' }}>We are here to help. Reach out to us for any queries.</p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'center' }}>
          
          {/* Address */}
          <div style={cardStyle}>
            <div style={iconContainerStyle}><MapPin size={32} /></div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#334155' }}>Our Location</h3>
            <p style={{ color: '#64748b', lineHeight: '1.6' }}>
              Rednex Pharma HQ,<br/>
              B-404, Rednex Heights, Near Pharma Square,<br/>
              Ahmedabad, Gujarat - 380001
            </p>
          </div>

          {/* Phone */}
          <div style={cardStyle}>
            <div style={iconContainerStyle}><Phone size={32} /></div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#334155' }}>Phone Number</h3>
            <p style={{ color: '#64748b', lineHeight: '1.6' }}>
              +91 98765 43210<br/>
              +91 79 1234 5678
            </p>
          </div>

          {/* Email */}
          <div style={cardStyle}>
            <div style={iconContainerStyle}><Mail size={32} /></div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#334155' }}>Email Address</h3>
            <p style={{ color: '#64748b', lineHeight: '1.6' }}>
              support@rednexpharma.com<br/>
              info@rednexpharma.com
            </p>
          </div>

           {/* Hours */}
           <div style={cardStyle}>
            <div style={iconContainerStyle}><Clock size={32} /></div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#334155' }}>Working Hours</h3>
            <p style={{ color: '#64748b', lineHeight: '1.6' }}>
              Mon - Sat: 9:00 AM - 8:00 PM<br/>
              Sunday: Closed
            </p>
          </div>

        </div>
      </div>

    </div>
  );
};

export default Contact;