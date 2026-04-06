import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff, AlertCircle } from 'lucide-react'; // Added AlertCircle icon
import { THEME } from '../theme'; 

const Login = () => {
  const auth = useAuth();
  const login = auth ? auth.login : () => console.log("Auth Context missing");
  
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/order-medicine";

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  
  // NEW: State to manage UI error messages
  const [loginError, setLoginError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoginError(''); // Clear any previous errors
    setIsLoading(true);

    fetch("http://localhost:3000/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    })
    
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        login(data.userid); // Pass userId to AuthContext
        navigate(from, { replace: true });
      } else {
        // Trigger the error UI instead of an alert
        setLoginError(data.message || "Invalid email or password.");
      }
    })
    .catch(err => {
      console.error("Login error:", err);
      // Fallback error message for server issues
      setLoginError("Unable to connect to the server. Please try again later.");
    })
    .finally(() => {
      setIsLoading(false);
    });
    
  };

  const primaryColor = THEME?.primary || '#0f3433';
  const textSecondary = THEME?.textSecondary || '#64748b';

  // Base Input Style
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
    // Make borders red if there is a login error
    if (loginError) return '#ef4444'; 
    return focusedField === fieldName ? primaryColor : 'white';
  };

  // Reusable Link Style
  const linkTextStyle = {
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

      {/* Centered Login Card */}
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
            <h1 style={{ fontSize: '2rem', fontWeight: '700', color: primaryColor, marginBottom: '0.25rem' }}>Welcome Back</h1>
            <p style={{ color: textSecondary, fontSize: '0.9rem' }}>Sign in to your account</p>
          </div>

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            
            {/* Email Field */}
            <div>
              <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: '600', color: primaryColor, fontSize: '0.85rem' }}>Email Address</label>
              <input 
                type="email" 
                required 
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if(loginError) setLoginError(''); // Clear error when user types
                }}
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
                    if(loginError) setLoginError(''); // Clear error when user types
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
            </div>

            {/* NEW: Elegant Error Message Box */}
            {loginError && (
              <div style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.5rem',
                backgroundColor: '#fef2f2',
                border: '1px solid #fecaca',
                padding: '0.75rem 1rem',
                borderRadius: '0.5rem',
                marginTop: '0.25rem',
                animation: 'slideDown 0.3s ease-out forwards'
              }}>
                <AlertCircle size={18} color="#ef4444" style={{ flexShrink: 0, marginTop: '0.1rem' }} />
                <p style={{ margin: 0, color: '#ef4444', fontSize: '0.85rem', fontWeight: '500', lineHeight: '1.4' }}>
                  {loginError}
                </p>
              </div>
            )}

            {/* Submit Button */}
            <button 
              type="submit" 
              disabled={isLoading}
              className="btn-animate"
              style={{ 
                width: '100%',
                borderRadius: '9999px',
                backgroundColor: isLoading ? '#94a3b8' : 'rgb(11, 43, 38)',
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
                cursor: isLoading ? 'not-allowed' : 'pointer',
                marginTop: '0.5rem',
                marginBottom: '0'
              }}
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>

            {/* Forgot Password Text & Link */}
            <p style={{ 
              textAlign: 'center', 
              marginTop: '1.5rem', 
              color: textSecondary, 
              fontSize: '16px',
              fontFamily: "'Plus Jakarta Sans', sans-serif" 
            }}>
              Don't remember password?{' '}
              <Link to="/forgot-password" style={linkTextStyle}>
                Forgot Password
              </Link>
            </p>

          </form>

          {/* Sign Up Link */}
          <p style={{ 
            textAlign: 'center', 
            marginTop: '0.5rem',
            color: textSecondary, 
            fontSize: '16px',
            fontFamily: "'Plus Jakarta Sans', sans-serif" 
          }}>
            Don't have an account?{' '}
            <Link to="/signup" style={linkTextStyle}>
              Sign Up
            </Link>
          </p>

        </div>
      </div>
      
      {/* CSS for the error message animation */}
      <style>{`
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default Login;