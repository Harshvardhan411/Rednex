import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  ArrowRight, ShieldCheck, Truck, Sparkles, Search, 
  ShoppingBag, Star, Activity, Pill, Droplet,
  Lightbulb, RefreshCw, Target, Heart, Smile, Zap, Quote
} from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();

  const handleGetStarted = () => {
    if (isLoggedIn) navigate('/order-medicine');
    else navigate('/signup');
  };

  // Array for Core Values to map through easily
  const coreValues = [
    { name: 'Innovation', icon: <Lightbulb size={18} /> },
    { name: 'Flexibility', icon: <RefreshCw size={18} /> },
    { name: 'Honesty', icon: <ShieldCheck size={18} /> },
    { name: 'Commitment', icon: <Target size={18} /> },
    { name: 'Passion', icon: <Heart size={18} /> },
    { name: 'Positivity', icon: <Smile size={18} /> },
    { name: 'Swift Services', icon: <Zap size={18} /> }
  ];

  return (
    <div className="home-wrapper">
      <style>{`
        .home-wrapper {
          font-family: 'Plus Jakarta Sans', sans-serif;
          color: #0f172a;
          position: relative;
        }
        
        /* Fixed background container to prevent scrollbars */
        .bg-container {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          z-index: -1;
          background-color: #f8fafc;
          overflow: hidden;
          pointer-events: none;
        }
        
        /* Animated Orbs */
        .bg-shape {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.5;
          animation: float 20s infinite ease-in-out alternate;
        }
        .shape-1 { top: -10%; left: -10%; width: 50vw; height: 50vw; background: #a7f3d0; animation-delay: 0s; }
        .shape-2 { top: 30%; right: -20%; width: 60vw; height: 60vw; background: #bae6fd; animation-delay: -5s; }
        .shape-3 { bottom: -20%; left: 10%; width: 50vw; height: 50vw; background: #bbf7d0; animation-delay: -10s; }
        
        @keyframes float {
          0% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, -50px) scale(1.1); }
          100% { transform: translate(-20px, 20px) scale(0.9); }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-up { animation: fadeIn 0.8s ease-out forwards; }
        
        .container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 clamp(1.25rem, 5vw, 2.5rem);
          position: relative;
          z-index: 1;
        }
        
        .section { padding: clamp(3rem, 8vw, 5rem) 0; }
        
        /* Hero */
        .hero {
          padding-top: clamp(4rem, 10vw, 8rem);
          padding-bottom: clamp(3rem, 8vw, 5rem);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 3rem;
        }
        .hero-content { width: 100%; max-width: 600px; }
        
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.8);
          color: #0b2b26;
          padding: 0.5rem 1.25rem;
          border-radius: 99px;
          font-weight: 700;
          font-size: clamp(0.8rem, 2vw, 0.9rem);
          margin-bottom: 1.5rem;
          box-shadow: 0 4px 6px rgba(0,0,0,0.02);
        }
        
        .hero h1 {
          font-size: clamp(2.5rem, 5vw, 4rem);
          line-height: 1.1;
          font-weight: 800;
          color: #0b2b26;
          margin: 0 0 1rem 0;
          letter-spacing: -0.02em;
        }
        
        .hero p {
          font-size: clamp(1rem, 2vw, 1.15rem);
          color: #475569;
          line-height: 1.6;
          margin: 0 0 2rem 0;
          font-weight: 500;
        }
        
        .hero-btns { display: flex; gap: 1rem; flex-wrap: wrap; }
        
        .btn-primary {
          background: #0b2b26; color: white;
          padding: clamp(0.8rem, 2vw, 1rem) clamp(1.5rem, 4vw, 2rem);
          border-radius: 99px; font-weight: 600; border: none;
          cursor: pointer; display: flex; align-items: center; justify-content: center;
          gap: 0.5rem; transition: transform 0.2s, box-shadow 0.2s;
          font-size: clamp(1rem, 2vw, 1.1rem);
          box-shadow: 0 10px 20px rgba(11, 43, 38, 0.2); flex: 1; min-width: fit-content;
        }
        .btn-primary:hover { transform: translateY(-3px); box-shadow: 0 15px 25px rgba(11, 43, 38, 0.3); }
        
        /* Glass Panel */
        .glass-panel {
          background: rgba(255, 255, 255, 0.5);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.8);
          border-radius: 1.5rem; padding: 2rem;
          box-shadow: 0 20px 40px -10px rgba(0,0,0,0.1);
          min-width: 320px; 
          display: none; 
        }
        @media (min-width: 1024px) { .glass-panel { display: block; } }
        
        .feature-row { display: flex; align-items: center; gap: 1rem; margin-bottom: 1.25rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(0,0,0,0.05); }
        .feature-row:last-child { margin-bottom: 0; padding-bottom: 0; border-bottom: none; }
        .icon-box { background: white; padding: 0.8rem; border-radius: 1rem; box-shadow: 0 4px 6px rgba(0,0,0,0.02); display: flex; align-items: center; justify-content: center; }
        
        /* Stats */
        .stats-grid {
          display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem;
          background: rgba(255, 255, 255, 0.6); backdrop-filter: blur(10px);
          padding: clamp(1.5rem, 3vw, 2rem); border-radius: 1.5rem;
          border: 1px solid rgba(255,255,255,0.8); box-shadow: 0 10px 30px rgba(0,0,0,0.03);
        }
        .stat-item { text-align: center; }
        .stat-item h3 { font-size: clamp(1.5rem, 3vw, 2.2rem); font-weight: 800; color: #0b2b26; margin: 0 0 0.25rem 0; }
        .stat-item p { color: #64748b; margin: 0; font-size: clamp(0.8rem, 1.5vw, 0.95rem); font-weight: 600; }
        @media (max-width: 768px) { .stats-grid { grid-template-columns: repeat(2, 1fr); gap: 1rem; } }
        
        /* Categories */
        .section-header { text-align: center; margin-bottom: clamp(2rem, 5vw, 3rem); }
        .section-header h2 { font-size: clamp(1.8rem, 4vw, 2.5rem); font-weight: 800; color: #0b2b26; margin: 0 0 0.5rem 0; }
        .section-header p { color: #64748b; font-size: clamp(0.95rem, 2vw, 1.1rem); max-width: 600px; margin: 0 auto; }
        
        .cat-grid { display: flex; flex-wrap: wrap; justify-content: center; gap: 1.5rem; }
        
        .cat-card {
          background: rgba(255,255,255,0.7); backdrop-filter: blur(10px);
          padding: 1.5rem 1rem; border-radius: 1rem; text-align: center;
          transition: all 0.3s ease; cursor: pointer; border: 1px solid white;
          box-shadow: 0 4px 6px rgba(0,0,0,0.02);
          flex: 1 1 200px; max-width: 250px; 
        }
        .cat-card:hover { transform: translateY(-5px); background: white; box-shadow: 0 10px 20px rgba(0,0,0,0.05); }
        .cat-icon {
          width: 60px; height: 60px; background: #f0fdf4; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 1rem; color: #166534; transition: transform 0.3s;
        }
        .cat-card:hover .cat-icon { transform: scale(1.1); }
        
        /* Steps */
        .steps-grid { display: grid; grid-template-columns: repeat(1, 1fr); gap: 2rem; }
        @media (min-width: 768px) { .steps-grid { grid-template-columns: repeat(3, 1fr); } }
        .step-card { background: white; padding: 2rem 1.5rem 1.5rem; border-radius: 1.25rem; text-align: center; box-shadow: 0 4px 15px rgba(0,0,0,0.03); position: relative; }
        .step-number {
          position: absolute; top: -15px; left: 50%; transform: translateX(-50%);
          width: 40px; height: 40px; background: #0b2b26; color: white; border-radius: 50%;
          display: flex; align-items: center; justify-content: center; font-weight: 800; border: 4px solid #f8fafc;
        }

        /* --- NEW: Vision & Values Section --- */
        .vision-layout {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
          margin-top: 2rem;
        }
        @media (min-width: 992px) {
          .vision-layout { grid-template-columns: 1fr 1fr; align-items: stretch; }
        }

        .vision-card {
          background: white;
          padding: clamp(2rem, 4vw, 3rem);
          border-radius: 1.5rem;
          box-shadow: 0 20px 40px -10px rgba(0,0,0,0.05);
          border: 1px solid rgba(0,0,0,0.05);
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .quote-block {
          background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
          border-left: 4px solid #16a34a;
          padding: 1.5rem;
          border-radius: 0 1rem 1rem 0;
          margin-top: 2rem;
          position: relative;
        }

        .values-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          align-content: center;
        }

        .value-pill {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background: white;
          color: #0b2b26;
          padding: 0.85rem 1.5rem;
          border-radius: 99px;
          font-weight: 700;
          font-size: 0.95rem;
          transition: all 0.3s ease;
          border: 1px solid #e2e8f0;
          box-shadow: 0 4px 6px rgba(0,0,0,0.02);
          cursor: default;
        }
        
        .value-pill:hover {
          transform: translateY(-4px);
          background: #0b2b26;
          color: white;
          border-color: #0b2b26;
          box-shadow: 0 10px 20px rgba(11, 43, 38, 0.15);
        }
      `}</style>

      {/* Background Container */}
      <div className="bg-container">
        <div className="bg-shape shape-1"></div>
        <div className="bg-shape shape-2"></div>
        <div className="bg-shape shape-3"></div>
      </div>

      {/* Hero Section */}
      <div className="container">
        <div className="hero animate-up">
          <div className="hero-content">
            <div className="hero-badge"><Sparkles size={16} color="#10b981" />The Future of Pharmacy</div>
            <h1>Your Health,<br/>Delivered with Care.</h1>
            <p>Order genuine medicines, discover health products, and manage your wellness from the comfort of your home. Fast, safe, and entirely reliable.</p>
            <div className="hero-btns">
              <button onClick={handleGetStarted} className="btn-primary">Order Medicine<ArrowRight size={18}/></button>
            </div>
          </div>
          
          <div className="glass-panel">
            <div className="feature-row">
              <div className="icon-box" style={{ color: '#16a34a' }}><ShieldCheck size={24} /></div>
              <div>
                <h4 style={{ margin: '0 0 0.2rem 0', color: '#0b2b26', fontSize: '1.05rem' }}>100% Genuine</h4>
                <span style={{ fontSize: '0.85rem', color: '#64748b' }}>Quality Assured</span>
              </div>
            </div>
            <div className="feature-row">
              <div className="icon-box" style={{ color: '#2563eb' }}><Truck size={24} /></div>
              <div>
                <h4 style={{ margin: '0 0 0.2rem 0', color: '#0b2b26', fontSize: '1.05rem' }}>Express Delivery</h4>
                <span style={{ fontSize: '0.85rem', color: '#64748b' }}>To your doorstep</span>
              </div>
            </div>
            <div className="feature-row">
              <div className="icon-box" style={{ color: '#ea580c' }}><Star size={24} /></div>
              <div>
                <h4 style={{ margin: '0 0 0.2rem 0', color: '#0b2b26', fontSize: '1.05rem' }}>4.9/5 Rating</h4>
                <span style={{ fontSize: '0.85rem', color: '#64748b' }}>50k+ Users</span>
              </div>
            </div>
          </div>
        </div>

        <div className="stats-grid animate-up" style={{ animationDelay: '0.2s' }}>
          <div className="stat-item"><h3>1M+</h3><p>Orders Delivered</p></div>
          <div className="stat-item"><h3>50k+</h3><p>Products</p></div>
          <div className="stat-item"><h3>98%</h3><p>Happy Customers</p></div>
          <div className="stat-item"><h3>24/7</h3><p>Expert Support</p></div>
        </div>
      </div>

      {/* Categories Section */}
      <div className="section">
        <div className="container">
          <div className="section-header">
            <h2>Shop by Category</h2>
            <p>Explore our wide range of products designed to support your health, wellness, and daily personal care needs.</p>
          </div>
          <div className="cat-grid">
            {[
              { name: 'Tablets', icon: <Activity size={28} /> }, 
              { name: 'Capsules', icon: <Pill size={28} /> }, 
              { name: 'Syrups', icon: <Droplet size={28} /> }
            ].map((cat, i) => (
              <div key={i} className="cat-card" onClick={() => navigate('/order-medicine?type=' + cat.name.toLowerCase())}>
                <div className="cat-icon">{cat.icon}</div>
                <h4 style={{ margin: 0, color: '#0b2b26', fontSize: '1.05rem', fontWeight: '700' }}>{cat.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How it Works Section */}
      <div className="section" style={{ backgroundColor: 'rgba(255,255,255,0.4)', backdropFilter: 'blur(10px)' }}>
        <div className="container">
          <div className="section-header">
            <h2>How Rednex Works</h2>
            <p>Three simple steps to get your healthcare essentials delivered straight to your door.</p>
          </div>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <Search size={32} color="#10b981" style={{ margin: '0.5rem auto 1rem' }} />
              <h3 style={{ fontSize: '1.15rem', margin: '0 0 0.5rem 0', color: '#0b2b26' }}>Find Your Medicine</h3>
              <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: '1.5', margin: 0 }}>Easily search our catalog for the medications and products you need.</p>
            </div>
            <div className="step-card">
              <div className="step-number">2</div>
              <ShoppingBag size={32} color="#10b981" style={{ margin: '0.5rem auto 1rem' }} />
              <h3 style={{ fontSize: '1.15rem', margin: '0 0 0.5rem 0', color: '#0b2b26' }}>Add to Cart</h3>
              <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: '1.5', margin: 0 }}>Select quantities and proceed to our secure checkout.</p>
            </div>
            <div className="step-card">
              <div className="step-number">3</div>
              <Truck size={32} color="#10b981" style={{ margin: '0.5rem auto 1rem' }} />
              <h3 style={{ fontSize: '1.15rem', margin: '0 0 0.5rem 0', color: '#0b2b26' }}>Fast Delivery</h3>
              <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: '1.5', margin: 0 }}>Sit back and relax. We will bring your order safely to your door.</p>
            </div>
          </div>
        </div>
      </div>

      {/* --- NEW: Vision & Core Values Section --- */}
      <div className="section">
        <div className="container">
          <div className="section-header" style={{ marginBottom: '1rem' }}>
            <h2>Our Vision & Core Values</h2>
            <p>The principles that drive us to build a healthier world.</p>
          </div>
          
          <div className="vision-layout">
            {/* Left Column: Vision & Mission */}
            <div className="vision-card">
              <h3 style={{ fontSize: '1.5rem', color: '#0b2b26', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Activity color="#10b981" /> Our Vision
              </h3>
              <p style={{ color: '#475569', lineHeight: '1.8', margin: 0 }}>
                Our vision is to ensure the highest standards of quality and assurance in the products manufactured at our facility. We are dedicated to delivering superior quality products without compromise and aim to establish a world-class manufacturing presence both in India and globally. Our goal is to evolve into a global healthcare organization that is propelled by our workforce, research initiatives, and technological advancements.
              </p>

              <div className="quote-block">
                <Quote size={24} color="#16a34a" style={{ position: 'absolute', top: '-12px', left: '1rem', background: '#f8fafc', borderRadius: '50%', padding: '2px' }} />
                <p style={{ color: '#0b2b26', fontWeight: '600', fontSize: '1.1rem', margin: 0, fontStyle: 'italic', lineHeight: '1.5' }}>
                  "To enhance the quality of life globally by supporting individuals in maintaining their health through innovative pharmaceutical products."
                </p>
              </div>
            </div>

            {/* Right Column: Core Values Grid */}
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <h3 style={{ fontSize: '1.5rem', color: '#0b2b26', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Sparkles color="#10b981" /> Core Values
              </h3>
              <div className="values-grid">
                {coreValues.map((value, idx) => (
                  <div key={idx} className="value-pill">
                    <span style={{ color: '#16a34a', display: 'flex' }}>{value.icon}</span>
                    {value.name}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* End Vision & Core Values */}

    </div>
  );
};

export default Home;