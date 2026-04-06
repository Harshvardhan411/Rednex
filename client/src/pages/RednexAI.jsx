import React from 'react';
import { useNavigate } from 'react-router-dom'; // 1. Import useNavigate
import { Bot, Sparkles } from 'lucide-react';

const RednexAI = () => {
  const navigate = useNavigate(); // 2. Initialize navigate

  return (
    <div style={{ 
      minHeight: '80vh', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      backgroundColor: 'white',
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      padding: '2rem 1.5rem',
      textAlign: 'center'
    }}>
      
      <div style={{ 
        backgroundColor: '#dcfce7', 
        padding: '1.5rem', 
        borderRadius: '50%', 
        marginBottom: '2rem',
        color: 'rgb(11, 43, 38)'
      }}>
        <Bot size={64} />
      </div>

      <h1 style={{ fontSize: '3.5rem', fontWeight: 'bold', color: 'rgb(11, 43, 38)', marginBottom: '1rem' }}>
        Meet Rednex<span style={{ color: '#16a34a' }}>AI</span>
      </h1>
      
      <p style={{ fontSize: '1.25rem', color: '#64748b', maxWidth: '600px', marginBottom: '3rem', lineHeight: '1.6' }}>
        Your intelligent health assistant. Get instant answers to your medical queries, dosage information, and wellness tips.
      </p>

      {/* 3. Add onClick to redirect to /chatbot */}
      <button 
        onClick={() => navigate('/chatbot')} 
        className="btn-animate" 
        style={{ 
          backgroundColor: 'rgb(11, 43, 38)', 
          color: 'white', 
          padding: '1rem 2.5rem', 
          borderRadius: '9999px', 
          border: 'none', 
          fontSize: '1.1rem', 
          fontWeight: '600', 
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          boxShadow: '0 10px 20px rgba(11, 43, 38, 0.2)'
        }}
      >
        <Sparkles size={20} />
        Start Chatting
      </button>

    </div>
  );
};

export default RednexAI;