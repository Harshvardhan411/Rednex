import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, Bot, User, ArrowLeft, Sparkles, Package, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { THEME } from '../theme'; 

const Chatbot = () => {
  const navigate = useNavigate();
  const { userId } = useAuth();
  
  const [messages, setMessages] = useState([
    { 
      id: 1, 
      sender: 'bot', 
      text: 'Hello! I am Rednex AI. I can help you track your orders, find product information, or answer any pharmacy-related queries. How can I assist you today?' 
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll to the latest message
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // --- QUICK MENU OPTIONS (Updated) ---
  const quickQueries = [
    { icon: <Package size={16} />, text: 'Track my recent order', query: 'What is the status of my recent order?' },
    { icon: <AlertCircle size={16} />, text: 'Return Policy', query: 'What is your return policy for medicines?' },
  ];

  // --- HANDLE SENDING MESSAGES ---
  const handleSendMessage = async (text) => {
    if (!text.trim()) return;

    // 1. Add user message to UI
    const newUserMsg = { id: Date.now(), sender: 'user', text };
    setMessages((prev) => [...prev, newUserMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      // 2. Send to Flask Backend
      const response = await fetch('http://localhost:3000/api/chatbot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: text,
          userId: userId // Pass userId so Flask can look up their specific orders
        }),
      });

      if (!response.ok) throw new Error('Network response was not ok');
      
      const data = await response.json();
      
      // 3. Add bot response to UI
      setMessages((prev) => [...prev, { id: Date.now() + 1, sender: 'bot', text: data.reply }]);

    } catch (error) {
      console.error("Chatbot Error:", error);
      setMessages((prev) => [...prev, { 
        id: Date.now() + 1, 
        sender: 'bot', 
        text: 'Sorry, I am having trouble connecting to the server right now. Please try again later.' 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 5rem)', backgroundColor: '#f8fafc', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      
      {/* Header */}
      <div style={{ padding: '1rem 2rem', backgroundColor: 'white', borderBottom: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 2px 4px rgba(0,0,0,0.02)', zIndex: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: '#64748b' }}>
            <ArrowLeft size={20} />
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: '40px', height: '40px', background: 'linear-gradient(135deg, #0B2B26 0%, #16a34a 100%)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
              <Sparkles size={20} />
            </div>
            <div>
              <h1 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#0f172a', margin: 0 }}>Rednex AI Assistant</h1>
              <div style={{ fontSize: '0.8rem', color: '#10b981', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: '600' }}>
                <span style={{ width: '8px', height: '8px', backgroundColor: '#10b981', borderRadius: '50%', display: 'inline-block' }}></span>
                Online
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '900px', margin: '0 auto', width: '100%' }}>
        
        {/* Messages */}
        {messages.map((msg) => (
          <div key={msg.id} style={{ display: 'flex', gap: '1rem', alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start', maxWidth: '80%' }}>
            {msg.sender === 'bot' && (
              <div style={{ width: '36px', height: '36px', backgroundColor: '#e2e8f0', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#475569', flexShrink: 0 }}>
                <Bot size={20} />
              </div>
            )}
            
            <div style={{ 
              backgroundColor: msg.sender === 'user' ? '#0B2B26' : 'white', 
              color: msg.sender === 'user' ? 'white' : '#334155',
              padding: '1rem 1.25rem', 
              borderRadius: msg.sender === 'user' ? '1.25rem 1.25rem 0 1.25rem' : '1.25rem 1.25rem 1.25rem 0',
              border: msg.sender === 'bot' ? '1px solid #e2e8f0' : 'none',
              boxShadow: '0 4px 6px rgba(0,0,0,0.02)',
              lineHeight: '1.6',
              fontSize: '0.95rem'
            }}>
              {msg.text}
            </div>

            {msg.sender === 'user' && (
              <div style={{ width: '36px', height: '36px', backgroundColor: '#f0fdf4', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#16a34a', flexShrink: 0 }}>
                <User size={20} />
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div style={{ display: 'flex', gap: '1rem', alignSelf: 'flex-start' }}>
             <div style={{ width: '36px', height: '36px', backgroundColor: '#e2e8f0', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#475569' }}>
                <Bot size={20} />
              </div>
              <div style={{ backgroundColor: 'white', padding: '1rem', borderRadius: '1.25rem 1.25rem 1.25rem 0', border: '1px solid #e2e8f0', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <span className="dot-bounce" style={{ animationDelay: '0s' }}>.</span>
                <span className="dot-bounce" style={{ animationDelay: '0.2s' }}>.</span>
                <span className="dot-bounce" style={{ animationDelay: '0.4s' }}>.</span>
              </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Menu & Input Area */}
      <div style={{ backgroundColor: 'white', borderTop: '1px solid #e2e8f0', padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ maxWidth: '900px', width: '100%' }}>
          
          {/* Quick Menu Pills */}
          <div style={{ display: 'flex', gap: '0.75rem', overflowX: 'auto', paddingBottom: '1rem', scrollbarWidth: 'none' }}>
            {quickQueries.map((item, idx) => (
              <button 
                key={idx}
                onClick={() => handleSendMessage(item.query)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.5rem', whiteSpace: 'nowrap',
                  backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', color: '#475569',
                  padding: '0.6rem 1rem', borderRadius: '9999px', fontSize: '0.85rem', fontWeight: '600',
                  cursor: 'pointer', transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#f0fdf4'; e.currentTarget.style.borderColor = '#16a34a'; e.currentTarget.style.color = '#16a34a'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#f8fafc'; e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.color = '#475569'; }}
              >
                {item.icon} {item.text}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(inputValue); }}
            style={{ display: 'flex', gap: '1rem', alignItems: 'center', backgroundColor: '#f1f5f9', padding: '0.5rem 0.5rem 0.5rem 1.5rem', borderRadius: '9999px', border: '1px solid #e2e8f0' }}
          >
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask me about products, orders, or health..."
              style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: '1rem', color: '#0f172a', fontFamily: 'inherit' }}
            />
            <button 
              type="submit" 
              disabled={!inputValue.trim() || isLoading}
              style={{ 
                backgroundColor: inputValue.trim() ? '#0B2B26' : '#cbd5e1', 
                color: 'white', border: 'none', width: '45px', height: '45px', 
                borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', 
                cursor: inputValue.trim() ? 'pointer' : 'not-allowed', transition: 'background-color 0.2s' 
              }}
            >
              <Send size={20} style={{ marginLeft: '2px' }} />
            </button>
          </form>
        </div>
      </div>

      {/* Loader CSS */}
      <style>{`
        .dot-bounce {
          display: inline-block;
          font-size: 1.5rem;
          line-height: 1;
          color: #94a3b8;
          animation: bounce 1.4s infinite ease-in-out both;
        }
        @keyframes bounce {
          0%, 80%, 100% { transform: scale(0); }
          40% { transform: scale(1); }
        }
        ::-webkit-scrollbar { display: none; } /* Hides scrollbar for horizontal menu */
      `}</style>

    </div>
  );
};

export default Chatbot;