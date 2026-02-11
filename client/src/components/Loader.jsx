import React from 'react';

const Loader = () => {
  // Styles for the shimmer animation background
  const shimmerStyle = {
    animationDuration: '1.5s',
    animationFillMode: 'forwards',
    animationIterationCount: 'infinite',
    animationName: 'shimmer',
    animationTimingFunction: 'linear',
    // Gradient creates the "wave" of light moving across
    backgroundImage: 'linear-gradient(to right, #f1f5f9 0%, #e2e8f0 20%, #f1f5f9 40%, #f1f5f9 100%)',
    backgroundSize: '1000px 100%',
    borderRadius: '8px',
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem',
    width: '100%',
    boxSizing: 'border-box'
  };

  return (
    <div style={{ 
      position: 'fixed', 
      top: 0, 
      left: 0, 
      width: '100vw', 
      height: '100vh', 
      backgroundColor: 'white', 
      zIndex: 9999,
      overflowY: 'auto' // Allow scrolling if content is long
    }}>
      {/* Keyframes for the shimmer movement */}
      <style>{`
        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }
      `}</style>

      {/* --- 1. Navbar Skeleton --- */}
      <div style={{ 
        height: '5rem', 
        borderBottom: '1px solid #e2e8f0', 
        display: 'flex', 
        alignItems: 'center', 
        padding: '0 2rem', 
        justifyContent: 'space-between',
        backgroundColor: 'white'
      }}>
        {/* Logo Area */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ ...shimmerStyle, width: '40px', height: '40px', borderRadius: '50%' }}></div>
          <div style={{ ...shimmerStyle, width: '150px', height: '24px' }}></div>
        </div>
        
        {/* Nav Links Area */}
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <div style={{ ...shimmerStyle, width: '80px', height: '20px', display: 'none', '@media (min-width: 768px)': { display: 'block' } }}></div>
          <div style={{ ...shimmerStyle, width: '80px', height: '20px', display: 'none', '@media (min-width: 768px)': { display: 'block' } }}></div>
          <div style={{ ...shimmerStyle, width: '40px', height: '40px', borderRadius: '50%' }}></div>
        </div>
      </div>

      {/* --- 2. Main Page Skeleton --- */}
      <div style={containerStyle}>
        
        {/* Hero / Search Section Placeholder */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '4rem', gap: '1.5rem' }}>
          <div style={{ ...shimmerStyle, width: '60%', height: '40px' }}></div>
          <div style={{ ...shimmerStyle, width: '40%', height: '20px' }}></div>
          <div style={{ ...shimmerStyle, width: '200px', height: '50px', borderRadius: '9999px', marginTop: '1rem' }}></div>
        </div>

        {/* Card Grid Placeholder */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: '2rem' 
        }}>
          {/* Generate 8 card skeletons */}
          {[...Array(8)].map((_, index) => (
            <div key={index} style={{ 
              border: '1px solid #f1f5f9', 
              borderRadius: '1.5rem', 
              padding: '1.5rem', 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '1rem',
              backgroundColor: 'white'
            }}>
              {/* Image Block */}
              <div style={{ ...shimmerStyle, width: '100%', height: '180px', borderRadius: '1rem' }}></div>
              
              {/* Title Line */}
              <div style={{ ...shimmerStyle, width: '85%', height: '24px' }}></div>
              
              {/* Price Line */}
              <div style={{ ...shimmerStyle, width: '40%', height: '24px' }}></div>
              
              {/* Button Block */}
              <div style={{ ...shimmerStyle, width: '100%', height: '45px', borderRadius: '9999px', marginTop: 'auto' }}></div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Loader;