import React from 'react';
import { useAuth } from '../context/AuthContext';

const AnalyzerPage = () => {
  const { userId } = useAuth();

  return (
    <div style={{ width: '100%', height: '100vh', backgroundColor: '#f8fafc', padding: '2rem' }}>
      <h1 style={{ fontSize: '2rem', color: '#0f172a', marginBottom: '1rem' }}>AI Report Analyzer</h1>
      
      {/* Embed the Next.js app here */}
      <div style={{ width: '100%', height: 'calc(100% - 80px)', borderRadius: '1rem', overflow: 'hidden', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
        <iframe 
          src={`http://localhost:3001?userId=${userId}`} 
          style={{ width: '100%', height: '100%', border: 'none' }}
          title="AI Analyzer"
        />
      </div>
    </div>
  );
};

export default AnalyzerPage;