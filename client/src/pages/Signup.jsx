import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff } from 'lucide-react';
import { THEME } from '../theme';

const Signup = () => {
  const auth = useAuth();
  const login = auth ? auth.login : () => console.log("Auth Context missing");
  
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  
  // NEW: State to hold password validation error messages
  const [passwordError, setPasswordError] = useState('');

  const validatePassword = (pass) => {
    if (pass.length < 8 || pass.length > 18) {
      return "Password must be between 8 and 18 characters.";
    }
    if (!/[A-Z]/.test(pass)) {
      return "Password must contain at least one uppercase letter.";
    }
    if (!/[a-z]/.test(pass)) {
      return "Password must contain at least one lowercase letter.";
    }
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(pass)) {
      return "Password must contain at least one special symbol.";
    }
    if (!/\d/.test(pass)) {
      return "Password must contain at least one digit.";
    }
    return ""; // Empty string means valid
  };

  const handleSignup = (e) => {
    e.preventDefault();
    
    // NEW: Run validation before sending data
    const errorMsg = validatePassword(password);
    if (errorMsg) {
      setPasswordError(errorMsg);
      return; // Stop the signup process if validation fails
    }

    const cartId = Math.floor(Math.random() * 1000000); 
    // In a real app, you would send this data to your backend
    fetch('http://localhost:3000/api/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName, email, password, cartId })
    })
    console.log({ fullName, email, password, cartId });
    login();
    navigate('/');
  };

  const primaryColor = THEME?.primary || '#0f3433';
  const textSecondary = THEME?.textSecondary || '#64748b';

  // --- Styles reused from Login.jsx ---
  
  const baseInputStyle = {
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '100%',
    lineHeight: 'inherit',
    color: 'inherit',
    margin: 0,
    padding: 0,
    height: '3rem',
    width: '100%',
    borderRadius: '0.75rem',
    borderWidth: '1px',
    borderStyle: 'solid',
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    paddingLeft: '1rem',
    paddingRight: '1rem', 
    backdropFilter: 'blur(4px)',
    outline: 'none',
    transition: 'border-color 0.2s ease-in-out'
  };

  const getBorderColor = (fieldName) => {
    // Make the border red if there is a password error and this is the password field
    if (fieldName === 'password' && passwordError) return '#ef4444'; 
    return focusedField === fieldName ? primaryColor : 'rgba(0,0,0,0.1)';
  };

  const loginLinkStyle = {
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: '16px',
    lineHeight: 'inherit',
    margin: 0,
    padding: 0,
    textTransform: 'none',
    backgroundColor: 'transparent',
    backgroundImage: 'none',
    cursor: 'pointer',
    fontWeight: 700,
    color: 'rgb(11, 43, 38)',
    transitionProperty: 'color, background-color, border-color, text-decoration-color, fill, stroke',
    transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
    transitionDuration: '150ms',
    textDecoration: 'none'
  };

  return (
    <div style={{ 
      minHeight: '100vh',
      width: '100%',
      backgroundColor: 'white', 
      display: 'flex', 
      flexDirection: 'column',
      position: 'relative',
      fontFamily: "'Plus Jakarta Sans', sans-serif"
    }}>
      
      {/* Top Left Logo */}
      <div style={{ padding: '1.25rem clamp(1.25rem, 5vw, 2rem)', flexShrink: 0 }}>
        <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
          <div style={{ width: '40px', height: '40px', backgroundColor: primaryColor, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', fontSize: '1.2rem' }}>R</div>
          <span style={{ fontSize: '1.5rem', fontWeight: '700', color: primaryColor }}>Rednex Pharma</span>
        </Link>
      </div>

      {/* Centered Signup Card */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
        <div style={{ 
          width: '100%', 
          maxWidth: '400px', 
          padding: '2rem',   
          backgroundColor: 'white',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.08)', 
          borderRadius: '20px',
          border: '1px solid rgba(0,0,0,0.05)'
        }}>
          
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <h1 style={{ fontSize: '2rem', fontWeight: '700', color: primaryColor, marginBottom: '0.25rem' }}>Create Account</h1>
          </div>

          <form onSubmit={handleSignup} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            
            {/* Full Name Field */}
            <div>
              <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: '600', color: primaryColor, fontSize: '0.85rem' }}>Full Name</label>
              <input 
                type="text" 
                required 
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="John Doe"
                style={{
                  ...baseInputStyle,
                  borderColor: getBorderColor('fullName')
                }}
                onFocus={() => setFocusedField('fullName')}
                onBlur={() => setFocusedField(null)}
              />
            </div>
                
            {/* Email Field */}
            <div>
              <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: '600', color: primaryColor, fontSize: '0.85rem' }}>Email Address</label>
              <input 
                type="email" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                style={{
                  ...baseInputStyle,
                  borderColor: getBorderColor('email')
                }}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
              />
            </div>

            {/* Password Field */}
            <div>
              <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: '600', color: primaryColor, fontSize: '0.85rem' }}>Password</label>
              <div style={{ position: 'relative' }}>
                <input 
                  type={showPassword ? "text" : "password"} 
                  required 
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setPasswordError(''); // Clear error when user types
                  }}
                  placeholder="••••••••"
                  style={{
                    ...baseInputStyle,
                    paddingRight: '2.5rem',
                    borderColor: getBorderColor('password')
                  }}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ 
                    position: 'absolute', 
                    right: '0.75rem', 
                    top: '50%', 
                    transform: 'translateY(-50%)', 
                    background: 'none', 
                    border: 'none', 
                    cursor: 'pointer',
                    color: '#94a3b8',
                    display: 'flex',
                    alignItems: 'center'
                  }}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              
              {/* NEW: Error Message Display */}
              {passwordError && (
                <p style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '0.5rem', marginBottom: '0', fontWeight: '500' }}>
                  {passwordError}
                </p>
              )}
            </div>

            {/* Sign Up Button */}
            <button 
              type="submit" 
              className="btn-animate"
              style={{ 
                width: '100%',
                borderRadius: '9999px',
                backgroundColor: 'rgb(11, 43, 38)',
                padding: '1rem 2rem',
                fontSize: '1.125rem',
                lineHeight: '1.75rem',
                fontWeight: '500',
                color: 'rgb(255, 255, 255)',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
                transition: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)',
                borderWidth: '0',
                borderStyle: 'solid',
                borderColor: 'hsl(var(--border))',
                cursor: 'pointer',
                marginTop: '1.5rem',
                marginBottom: '0'
              }}
            >
              Sign Up
            </button>

          </form>

          {/* Bottom Link */}
          <p style={{ 
            textAlign: 'center', 
            marginTop: '1.5rem', 
            color: textSecondary, 
            fontSize: '16px',
            fontFamily: "'Plus Jakarta Sans', sans-serif" 
          }}>
            Already have an account?{' '}
            <Link to="/login" style={loginLinkStyle}>
              Login
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Signup;