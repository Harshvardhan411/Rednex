import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer style={{ 
    backgroundColor: 'rgb(5, 31, 32)', 
    color: 'rgb(255, 255, 255)',
    paddingTop: '2rem',
    paddingBottom: '2rem',
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    width: '100%'
  }}>
    
    {/* --- SECTION 1: Main Content --- */}
    <div style={{ 
      maxWidth: '1200px', 
      margin: '0 auto', 
      padding: '0 2rem', 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
      gap: '3rem',
      marginBottom: '3rem'
    }}>
      
      {/* Column 1: Brand Info */}
      <div>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: 'bold', color: 'white' }}>Rednex Pharma</h3>
        <p style={{ 
          color: 'rgb(218, 241, 206)', 
          lineHeight: 1.6, 
          maxWidth: '250px',
          margin: 0 
        }}>
          Quality medicines for a healthier tomorrow.
        </p>
      </div>

      {/* Column 2: Quick Links */}
      <div>
        <h4 style={{ fontSize: '1.1rem', marginBottom: '1rem', fontWeight: '600', color: 'white' }}>Quick Links</h4>
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '0.6rem', 
          color: 'rgb(218, 241, 206)' 
        }}>
          <Link to="/order-medicine" style={{ color: 'inherit', textDecoration: 'none', transition: 'opacity 0.2s' }}>Products</Link>
          <span style={{ cursor: 'pointer' }}>About Us</span>
          <span style={{ cursor: 'pointer' }}>Contact</span>
        </div>
      </div>

      {/* Column 3: Support */}
      <div>
        <h4 style={{ fontSize: '1.1rem', marginBottom: '1rem', fontWeight: '600', color: 'white' }}>Support</h4>
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '0.6rem', 
          color: 'rgb(218, 241, 206)' 
        }}>
          <span style={{ cursor: 'pointer' }}>FAQ</span>
          <span style={{ cursor: 'pointer' }}>Shipping</span>
          <span style={{ cursor: 'pointer' }}>Returns</span>
        </div>
      </div>

      {/* Column 4: Contact */}
      <div>
        <h4 style={{ fontSize: '1.1rem', marginBottom: '1rem', fontWeight: '600', color: 'white' }}>Contact</h4>
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '0.6rem', 
          color: 'rgb(218, 241, 206)' 
        }}>
          <span>Email: info@rednexpharma.com</span>
          <span>Phone: +91 1800-123-4567</span>
          <span>Address: Mumbai, India</span>
        </div>
      </div>
    </div>

    {/* --- SEPARATOR LINE --- */}
    <div style={{ 
      borderTop: '1px solid rgba(255, 255, 255, 0.1)', 
      width: '100%',
      marginBottom: '2rem'
    }}></div>

    {/* --- SECTION 2: Copyright --- */}
    <div style={{ 
      maxWidth: '1200px', 
      margin: '0 auto', 
      padding: '0 2rem',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      position: 'relative'
    }}>
      <p style={{ 
        color: 'rgb(218, 241, 206)', 
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontSize: '0.9rem', 
        textAlign: 'center', 
        margin: 0,
        opacity: 1 
      }}>
        © 2024 Rednex Pharma. All rights reserved.
      </p>

      {/* REMOVED: "Made with Emergent" Badge */}
    </div>
  </footer>
);

export default Footer;