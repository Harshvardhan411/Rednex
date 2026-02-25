import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Package, MapPin, Phone, LogOut, Sparkles, CircleUser, Menu } from 'lucide-react'; 
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { THEME } from '../theme';

const Navbar = () => {
  const { cart, clearCart } = useCart();
  const { isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();
  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth < 768 : false);
  
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // mobile menu state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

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

  const handleLogout = () => {
    logout();
    clearCart();
    setIsDropdownOpen(false);
    navigate('/'); 
  };

  // --- UPDATED: Helper to Close Dropdown & Navigate ---
  const handleNav = (path) => {
    setIsDropdownOpen(false); // Close dropdown first
    navigate(path);           // Then navigate
  };

  const navLinkStyle = { 
    textDecoration: 'none', 
    color: '#334155', 
    fontWeight: 500,
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  };

  // brand link should be able to shrink on small screens but never disappear
  const brandLinkStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    textDecoration: 'none',
    flex: '1 1 auto',
    minWidth: 0 // allow flex child to shrink past its content
  };

  const dropdownItemStyle = {
    padding: '0.75rem 1rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    color: '#334155',
    cursor: 'pointer',
    borderBottom: '1px solid #f1f5f9',
    transition: 'background-color 0.2s',
    fontSize: '0.95rem'
  };

  const handleMouseEnter = (e) => e.currentTarget.style.backgroundColor = '#f8fafc';
  const handleMouseLeave = (e) => e.currentTarget.style.backgroundColor = 'transparent';

  const navStyle = { 
    display: 'flex',
    height: isMobile ? 'auto' : '5rem', 
    alignItems: 'center',
    justifyContent: 'space-between',
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    boxSizing: 'border-box',
    margin: 0,
    borderWidth: 0,
    width: '100%',
    position: 'sticky', 
    top: 0, 
    zIndex: 100,
    padding: isMobile ? '0.75rem 1rem' : '0 2rem', 
    transition: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)', 
    backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.8)' : 'white', 
    backdropFilter: isScrolled ? 'blur(8px)' : 'none',
    borderBottom: isScrolled ? '1px solid rgba(0,0,0,0.05)' : 'none',
    boxShadow: isScrolled ? '0 4px 6px -1px rgba(0, 0, 0, 0.05)' : 'none',
    flexWrap: isMobile ? 'wrap' : 'nowrap', // allow wrapping on mobile so brand stays visible
    rowGap: isMobile ? '0.5rem' : 0
  };

  const actionsWrapperStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: isMobile ? '1.25rem' : '2.5rem',
    flexWrap: 'nowrap',
    justifyContent: isMobile ? 'flex-end' : 'flex-start',
    width: 'auto',
    flex: '0 0 auto',
    marginTop: isMobile ? '0.5rem' : 0
  };

  const brandTextStyle = {
    fontSize: isMobile ? 'clamp(1.2rem, 5vw, 1.4rem)' : '1.5rem',
    fontWeight: 700,
    color: THEME.primary,
    whiteSpace: 'normal' // allow wrapping if needed on very small screens
  };

  return (
    <nav style={{ 
      ...navStyle
    }}>
      {/* Brand Logo */}
      <Link to="/" style={brandLinkStyle}>
        <div style={{ width: '40px', height: '40px', backgroundColor: THEME.primary, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', fontSize: '1.2rem' }}>R</div>
        <span style={brandTextStyle}>Rednex Pharma</span>
      </Link>

      {/* Navigation & Actions */}
      <div style={actionsWrapperStyle}>
        
          {/* mobile-only hamburger */}
        {isMobile ? (
          <>
            {/* always show cart icon on mobile */}
            <Link to="/cart" style={{ position: 'relative', color: THEME.primary, marginLeft: '1rem' }}>
              <ShoppingCart size={24} />
              {cartCount > 0 && <span style={{ position: 'absolute', top: -8, right: -8, background: THEME.primary, color: 'white', borderRadius: '50%', width: '18px', height: '18px', fontSize: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{cartCount}</span>}
            </Link>

            <div style={{ position: 'relative' }} ref={mobileMenuRef}>
              <Menu size={24} color={THEME.primary} style={{ cursor: 'pointer' }} onClick={() => setMobileMenuOpen(!mobileMenuOpen)} />
              {mobileMenuOpen && (
                <div style={{
                  position: 'absolute',
                  top: 'calc(100% + 0.5rem)',
                  right: 0,
                  width: '220px',
                  backgroundColor: 'white',
                  borderRadius: '12px',
                  boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
                  border: '1px solid #f1f5f9',
                  zIndex: 1000,
                  overflow: 'hidden'
                }}>
                  <div
                    style={dropdownItemStyle}
                    onClick={() => { setMobileMenuOpen(false); navigate('/rednex-ai'); }}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <Sparkles size={18} />
                    RednexAI
                  </div>
                  <div
                    style={dropdownItemStyle}
                    onClick={() => { setMobileMenuOpen(false); navigate('/order-medicine'); }}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    Products
                  </div>
                  {/* cart removed from mobile dropdown */}
                  {!isLoggedIn ? (
                    <div
                      style={dropdownItemStyle}
                      onClick={() => { setMobileMenuOpen(false); navigate('/login'); }}
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeave}
                    >
                      <User size={18} />
                      Login
                    </div>
                  ) : (
                    <div
                      style={dropdownItemStyle}
                      onClick={() => { handleLogout(); setMobileMenuOpen(false); }}
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeave}
                    >
                      <LogOut size={18} />
                      Logout
                    </div>
                  )}
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            {/* RednexAI Link */}
            <Link to="/rednex-ai" className="nav-link" style={navLinkStyle}>
              <Sparkles size="18" color={THEME.primary} />
              RednexAI
            </Link>

            {/* Products Link */}
            <Link to="/order-medicine" className="nav-link" style={navLinkStyle}>
              Products
            </Link>
            
            {/* Cart */}
            <Link to="/cart" style={{ position: 'relative', color: THEME.primary }}>
              <ShoppingCart size={24} />
              {cartCount > 0 && <span style={{ position: 'absolute', top: -8, right: -8, background: THEME.primary, color: 'white', borderRadius: '50%', width: '18px', height: '18px', fontSize: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{cartCount}</span>}
            </Link>

            {/* LOGIN / PROFILE SECTION */}
            {!isLoggedIn ? (
              <Link to="/login">
                <button className="btn-animate" style={{ 
                  backgroundColor: 'rgb(11, 43, 38)', 
                  color: 'rgb(255, 255, 255)', 
                  padding: '0.625rem 1.5rem',         
                  borderRadius: '9999px',             
                  fontWeight: '500',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: '1.1rem', 
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)' 
                }}>
                  Login
                </button>
              </Link>
            ) : (
              <div style={{ position: 'relative' }} ref={dropdownRef}>
                <div 
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', color: THEME.primary, cursor: 'pointer', border: '1px solid #e2e8f0' }}
                >
                   <User size={20} />
                </div>
                {isDropdownOpen && (
                  <div style={{
                    position: 'absolute',
                    top: 'calc(100% + 0.5rem)',
                    right: 0,
                    width: '220px',
                    backgroundColor: 'white',
                    borderRadius: '12px',
                    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
                    border: '1px solid #f1f5f9',
                    zIndex: 1000,
                    overflow: 'hidden'
                  }}>
                    {/* 1. My Profile - Updated onClick */}
                    <div style={dropdownItemStyle} 
                      onClick={() => handleNav('/profile')} 
                      onMouseEnter={handleMouseEnter} 
                      onMouseLeave={handleMouseLeave}
                    >
                      <CircleUser size={18} />
                      <span>My Profile</span>
                    </div>

                    {/* 2. My Orders - Updated onClick */}
                    <div 
                      style={dropdownItemStyle} 
                      onClick={() => handleNav('/my-orders')} 
                      onMouseEnter={handleMouseEnter} 
                      onMouseLeave={handleMouseLeave}
                    >
                      <Package size={18} />
                      <span>My Orders</span>
                    </div>

                    {/* 3. Addresses - Updated onClick */}
                    <div 
                      style={dropdownItemStyle} 
                      onClick={() => handleNav('/addresses')} 
                      onMouseEnter={handleMouseEnter} 
                      onMouseLeave={handleMouseLeave}
                    >
                      <MapPin size={18} />
                      <span>Addresses</span>
                    </div>

                    {/* 4. Contact Us - Updated onClick */}
                    <div 
                      style={dropdownItemStyle} 
                      onClick={() => handleNav('/contact')} 
                      onMouseEnter={handleMouseEnter} 
                      onMouseLeave={handleMouseLeave}
                    >
                      <Phone size={18} />
                      <span>Contact Us</span>
                    </div>

                    {/* 5. Logout */}
                    <div 
                      style={{ ...dropdownItemStyle, color: '#ef4444', borderBottom: 'none' }} 
                      onClick={handleLogout} 
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#fef2f2'} 
                      onMouseLeave={handleMouseLeave}
                    >
                      <LogOut size={18} />
                      <span>Logout</span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;