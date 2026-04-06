import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Package, MapPin, Phone, LogOut, Sparkles, CircleUser, Menu, X, ExternalLink } from 'lucide-react'; 
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { THEME } from '../theme';

const Navbar = () => {
  const { cart, clearCart } = useCart();
  const { isLoggedIn, logout, userId } = useAuth(); 
  const navigate = useNavigate();
  const location = useLocation();
  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);
  
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth < 768 : false);
  
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef(null);

  // Handle scroll and resize
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setIsDropdownOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    clearCart();
    setIsDropdownOpen(false);
    setMobileMenuOpen(false);
    navigate('/'); 
  };

  const handleNav = (path) => {
    setIsDropdownOpen(false); 
    setMobileMenuOpen(false);
    navigate(path);          
  };

  // --- External Redirect Handler ---
  const handleExternalAiRedirect = () => {
    setIsDropdownOpen(false);
    setMobileMenuOpen(false);
    // Pass the userId so the AI Analyzer knows who is logged in
    const aiUrl = `http://localhost:3001${userId ? `?userId=${userId}` : ''}`;
    // Opens the AI Analyzer in a new tab
    window.open(aiUrl, '_blank', 'noopener,noreferrer');
  };

  // --- STYLES ---
  const navStyle = { 
    display: 'flex',
    height: isMobile ? '4.5rem' : '5rem', 
    alignItems: 'center',
    justifyContent: 'space-between',
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    boxSizing: 'border-box',
    width: '100%',
    position: 'sticky', 
    top: 0, 
    zIndex: 100,
    padding: isMobile ? '0 1rem' : '0 3rem', 
    transition: 'all 300ms ease', 
    backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.9)' : 'white', 
    backdropFilter: isScrolled ? 'blur(10px)' : 'none',
    borderBottom: isScrolled ? '1px solid rgba(0,0,0,0.05)' : '1px solid transparent',
    boxShadow: isScrolled ? '0 4px 20px -5px rgba(0, 0, 0, 0.05)' : 'none',
  };

  const brandLinkStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    textDecoration: 'none',
  };

  const dropdownItemStyle = {
    padding: '0.85rem 1.2rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    color: '#334155',
    cursor: 'pointer',
    borderBottom: '1px solid #f8fafc',
    transition: 'all 0.2s ease',
    fontSize: '0.95rem',
    fontWeight: '500'
  };

  return (
    <nav style={navStyle}>
      
      {/* --- BRAND LOGO --- */}
      <Link to="/" style={brandLinkStyle}>
        <div style={{ 
          width: '42px', height: '42px', 
          background: `linear-gradient(135deg, ${THEME.primary}, #16a34a)`, 
          borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', 
          color: 'white', fontWeight: '800', fontSize: '1.4rem',
          boxShadow: '0 4px 10px rgba(22, 163, 74, 0.2)'
        }}>
          R
        </div>
        <span style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.5px' }}>
          Rednex <span style={{ color: THEME.primary }}>Pharma</span>
        </span>
      </Link>

      {/* --- MOBILE NAVIGATION --- */}
      {isMobile ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          
          <Link to="/cart" style={{ position: 'relative', color: '#334155', display: 'flex', alignItems: 'center' }}>
            <ShoppingCart size={24} />
            {cartCount > 0 && (
              <span style={{ position: 'absolute', top: -8, right: -8, background: '#ef4444', color: 'white', borderRadius: '50%', width: '18px', height: '18px', fontSize: '10px', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid white' }}>
                {cartCount}
              </span>
            )}
          </Link>

          <div style={{ position: 'relative' }} ref={mobileMenuRef}>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#334155', display: 'flex', alignItems: 'center', padding: '0.25rem' }}
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>

            {mobileMenuOpen && (
              <div style={{
                position: 'absolute', top: 'calc(100% + 1rem)', right: '-0.5rem', width: '240px',
                backgroundColor: 'white', borderRadius: '1rem', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
                border: '1px solid #f1f5f9', zIndex: 1000, overflow: 'hidden', padding: '0.5rem'
              }}>
                {/* Original Internal AI Button */}
                <div 
                  style={{ ...dropdownItemStyle, background: 'linear-gradient(135deg, #f0fdf4, #dcfce7)', color: '#166534', borderRadius: '0.5rem', marginBottom: '0.25rem', border: 'none' }} 
                  onClick={() => handleNav('/rednex-ai')}
                >
                  <Sparkles size={18} /> <span style={{ fontWeight: '700' }}>RednexAI</span>
                </div>

                {/* NEW: External AI Redirect Button */}
                <div 
                  style={{ ...dropdownItemStyle, color: THEME.primary, border: `1px solid #e2e8f0`, borderRadius: '0.5rem', marginBottom: '0.25rem' }} 
                  onClick={handleExternalAiRedirect}
                >
                  <ExternalLink size={18} /> <span style={{ fontWeight: '600' }}>External Analyzer</span>
                </div>
                
                <div style={dropdownItemStyle} onClick={() => handleNav('/order-medicine')}>
                  <Package size={18} /> Products
                </div>

                {!isLoggedIn ? (
                  <div style={{ ...dropdownItemStyle, marginTop: '0.5rem', justifyContent: 'center', backgroundColor: THEME.primary, color: 'white', borderRadius: '0.5rem', border: 'none' }} onClick={() => handleNav('/login')}>
                    <User size={18} /> Login
                  </div>
                ) : (
                  <>
                    <div style={{ margin: '0.5rem 0', borderTop: '1px solid #f1f5f9' }}></div>
                    <div style={dropdownItemStyle} onClick={() => handleNav('/profile')}><CircleUser size={18} /> My Profile</div>
                    <div style={dropdownItemStyle} onClick={() => handleNav('/my-orders')}><Package size={18} /> My Orders</div>
                    <div style={dropdownItemStyle} onClick={() => handleNav('/addresses')}><MapPin size={18} /> Addresses</div>
                    <div style={dropdownItemStyle} onClick={() => handleNav('/contact')}><Phone size={18} /> Contact Us</div>
                    <div style={{ ...dropdownItemStyle, color: '#ef4444', borderBottom: 'none' }} onClick={handleLogout}><LogOut size={18} /> Logout</div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      ) : (

        /* --- DESKTOP NAVIGATION --- */
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          
          {/* 1. Original RednexAI Button (Internal Route) */}
          <Link to="/rednex-ai" style={{ textDecoration: 'none' }}>
            <div style={{ 
              display: 'flex', alignItems: 'center', gap: '0.5rem', 
              background: 'linear-gradient(135deg, #0B2B26 0%, #16a34a 100%)', 
              color: 'white', padding: '0.5rem 1.25rem', borderRadius: '9999px', 
              fontWeight: '600', fontSize: '0.95rem',
              boxShadow: '0 4px 12px rgba(22, 163, 74, 0.25)', transition: 'transform 0.2s'
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <Sparkles size={16} /> RednexAI
            </div>
          </Link>

          {/* 2. NEW: External AI Analyzer Button */}
          <div 
            onClick={handleExternalAiRedirect}
            style={{ 
              display: 'flex', alignItems: 'center', gap: '0.5rem', 
              border: `1px solid ${THEME.primary}`, color: THEME.primary, 
              backgroundColor: '#f8fafc', padding: '0.45rem 1.25rem', 
              borderRadius: '9999px', fontWeight: '600', fontSize: '0.95rem', 
              cursor: 'pointer', transition: 'all 0.2s'
            }}
            onMouseEnter={e => { e.currentTarget.style.backgroundColor = THEME.primary; e.currentTarget.style.color = 'white'; }}
            onMouseLeave={e => { e.currentTarget.style.backgroundColor = '#f8fafc'; e.currentTarget.style.color = THEME.primary; }}
          >
            <ExternalLink size={16} /> Report AI
          </div>

          {/* 3. Products Link */}
          <Link to="/order-medicine" style={{ textDecoration: 'none', color: '#475569', fontWeight: '600', fontSize: '1rem', transition: 'color 0.2s' }} onMouseEnter={e => e.target.style.color = THEME.primary} onMouseLeave={e => e.target.style.color = '#475569'}>
            Products
          </Link>
          
          {/* 4. Cart Icon */}
          <Link to="/cart" style={{ position: 'relative', color: '#475569', transition: 'color 0.2s', display: 'flex', alignItems: 'center' }} onMouseEnter={e => e.currentTarget.style.color = THEME.primary} onMouseLeave={e => e.currentTarget.style.color = '#475569'}>
            <ShoppingCart size={24} />
            {cartCount > 0 && (
              <span style={{ position: 'absolute', top: -8, right: -10, background: '#ef4444', color: 'white', borderRadius: '50%', width: '20px', height: '20px', fontSize: '11px', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid white' }}>
                {cartCount}
              </span>
            )}
          </Link>

          {/* 5. Login / Profile Dropdown */}
          {!isLoggedIn ? (
            <Link to="/login" style={{ textDecoration: 'none' }}>
              <button style={{ 
                backgroundColor: '#f1f5f9', color: '#0f172a', padding: '0.6rem 1.5rem', 
                borderRadius: '9999px', fontWeight: '700', fontSize: '0.95rem', border: '1px solid #e2e8f0',
                cursor: 'pointer', transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '0.5rem'
              }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = THEME.primary; e.currentTarget.style.color = 'white'; e.currentTarget.style.borderColor = THEME.primary; }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = '#f1f5f9'; e.currentTarget.style.color = '#0f172a'; e.currentTarget.style.borderColor = '#e2e8f0'; }}
              >
                <User size={16} /> Login
              </button>
            </Link>
          ) : (
            <div style={{ position: 'relative' }} ref={dropdownRef}>
              <div 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                style={{ 
                  width: '42px', height: '42px', borderRadius: '50%', backgroundColor: '#f1f5f9', 
                  display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0f172a', 
                  cursor: 'pointer', border: '2px solid transparent', transition: 'border-color 0.2s' 
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = THEME.primary}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'transparent'}
              >
                 <User size={20} />
              </div>

              {/* Desktop User Dropdown */}
              {isDropdownOpen && (
                <div style={{
                  position: 'absolute', top: 'calc(100% + 0.75rem)', right: 0, width: '220px',
                  backgroundColor: 'white', borderRadius: '1rem',
                  boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
                  border: '1px solid #e2e8f0', zIndex: 1000, overflow: 'hidden', padding: '0.5rem'
                }}>
                  <div style={{ padding: '0.5rem 1rem', marginBottom: '0.5rem', borderBottom: '1px solid #f1f5f9' }}>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: '#64748b' }}>Signed in as</p>
                    <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.95rem', fontWeight: '700', color: '#0f172a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{localStorage.getItem('usename')}</p>
                  </div>
                  
                  <div style={{ ...dropdownItemStyle, borderRadius: '0.5rem' }} onClick={() => handleNav('/profile')} onMouseEnter={e => e.currentTarget.style.backgroundColor = '#f8fafc'} onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}>
                    <CircleUser size={18} color="#64748b" /> <span>My Profile</span>
                  </div>
                  <div style={{ ...dropdownItemStyle, borderRadius: '0.5rem' }} onClick={() => handleNav('/my-orders')} onMouseEnter={e => e.currentTarget.style.backgroundColor = '#f8fafc'} onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}>
                    <Package size={18} color="#64748b" /> <span>My Orders</span>
                  </div>
                  <div style={{ ...dropdownItemStyle, borderRadius: '0.5rem' }} onClick={() => handleNav('/addresses')} onMouseEnter={e => e.currentTarget.style.backgroundColor = '#f8fafc'} onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}>
                    <MapPin size={18} color="#64748b" /> <span>Addresses</span>
                  </div>
                  <div style={{ ...dropdownItemStyle, borderRadius: '0.5rem' }} onClick={() => handleNav('/contact')} onMouseEnter={e => e.currentTarget.style.backgroundColor = '#f8fafc'} onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}>
                    <Phone size={18} color="#64748b" /> <span>Contact Us</span>
                  </div>
                  
                  <div style={{ height: '1px', backgroundColor: '#f1f5f9', margin: '0.5rem 0' }}></div>
                  
                  <div style={{ ...dropdownItemStyle, color: '#ef4444', borderRadius: '0.5rem', borderBottom: 'none' }} onClick={handleLogout} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#fef2f2'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
                    <LogOut size={18} /> <span>Logout</span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;