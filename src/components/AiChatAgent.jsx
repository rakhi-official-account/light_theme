import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Compass, Sparkles, Map } from 'lucide-react';

const SUGGESTIONS = [
  { text: 'Book a silent forest walk', icon: Compass },
  { text: 'Request private hearth dinner', icon: Sparkles },
  { text: 'Onsen spring details', icon: Map },
  { text: 'Villas comparison', icon: Sparkles }
];

const RESPONSES = {
  forest: "It would be our absolute pleasure to arrange a silent forest walk. The moss trails are most serene during the golden hour of sunrise. Shall we coordinate a personal guide for tomorrow at 06:30?",
  dinner: "A private, wood-fired hearth feast can be prepared directly on your pavilion's terrace. Our chef is highlighting flame-roasted local mountain trout and gathered forest herbs this evening. Would you like us to reserve a table?",
  onsen: "The volcanic hot-spring waters of the Hinoki Onsen are kept at a therapeutic 41°C. We prepare the bath with natural hinoki leaf oils for a restorative muscle release under the cedar canopy.",
  villa: "We offer three private sanctuaries: Hinoki Pavilion (traditional cypress timber), Komorebi Shelter (modern concrete & basalt), and Moss Canopy Loft (suspended high in the oaks). All feature deep forest vistas and absolute isolation.",
  default: "Welcome to Aethelgard. I am here to help you escape the noise and find stillness. Tell me, how can I assist you in crafting your retreat today?"
};

export default function AiChatAgent() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'concierge',
      text: 'Welcome to Aethelgard. I am your virtual host. How may I guide your escape into the silence today?'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  const handleSendMessage = (text) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: text
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Formulate answer based on keywords
    const lowerText = text.toLowerCase();
    let responseText = RESPONSES.default;

    if (lowerText.includes('walk') || lowerText.includes('forest') || lowerText.includes('nature')) {
      responseText = RESPONSES.forest;
    } else if (lowerText.includes('dinner') || lowerText.includes('feast') || lowerText.includes('food') || lowerText.includes('eat')) {
      responseText = RESPONSES.dinner;
    } else if (lowerText.includes('onsen') || lowerText.includes('bath') || lowerText.includes('spring') || lowerText.includes('pool')) {
      responseText = RESPONSES.onsen;
    } else if (lowerText.includes('villa') || lowerText.includes('pavilion') || lowerText.includes('room')) {
      responseText = RESPONSES.villa;
    }

    // Simulate concierge typing delay
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'concierge',
          text: responseText
        }
      ]);
    }, 1500);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <>
      {/* Floating Concierge Badge */}
      <div 
        className="position-fixed floating-audio-container clickable"
        onClick={() => setIsOpen(true)}
        style={{
          bottom: '40px',
          right: '40px',
          zIndex: 10000,
          background: 'rgba(22, 27, 32, 0.85)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(184, 138, 68, 0.4)',
          borderRadius: '50px',
          padding: '12px 24px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
          transition: 'all 0.3s ease'
        }}
      >
        <span 
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.75rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--text-color)'
          }}
        >
          Ask Concierge
        </span>
        <div 
          style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            backgroundColor: 'var(--accent-color)',
            boxShadow: '0 0 10px var(--accent-color)',
            animation: 'pulseGlow 2s infinite ease-in-out'
          }}
        />
        <style>{`
          @keyframes pulseGlow {
            0% { opacity: 0.3; transform: scale(0.9); }
            50% { opacity: 1; transform: scale(1.2); }
            100% { opacity: 0.3; transform: scale(0.9); }
          }
        `}</style>
      </div>

      {/* Concierge Drawer Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 400 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 400 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              width: '100%',
              maxWidth: '420px',
              height: '100vh',
              background: 'rgba(12, 15, 18, 0.95)',
              backdropFilter: 'blur(20px)',
              borderLeft: '1px solid rgba(255, 255, 255, 0.05)',
              zIndex: 10001,
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '-20px 0 50px rgba(0,0,0,0.8)'
            }}
          >
            {/* Header */}
            <div 
              style={{
                padding: '30px',
                borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'between'
              }}
            >
              <div>
                <h3 style={{ fontSize: '1.1rem', letterSpacing: '0.2em', margin: 0, color: 'var(--accent-color)' }}>
                  AETHELGARD
                </h3>
                <span style={{ fontSize: '0.65rem', letterSpacing: '0.15em', color: 'var(--text-secondary)' }}>
                  CONCIERGE HOST
                </span>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-secondary)',
                  padding: '5px',
                  cursor: 'pointer',
                  marginLeft: 'auto'
                }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Chat Messages */}
            <div 
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: '30px',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px'
              }}
            >
              {messages.map((msg) => (
                <div 
                  key={msg.id}
                  style={{
                    alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                    maxWidth: '85%'
                  }}
                >
                  <div
                    style={{
                      background: msg.sender === 'user' ? 'var(--accent-color)' : 'rgba(255, 255, 255, 0.03)',
                      border: msg.sender === 'user' ? 'none' : '1px solid rgba(255,255,255,0.05)',
                      borderRadius: msg.sender === 'user' ? '12px 12px 0 12px' : '12px 12px 12px 0',
                      padding: '14px 18px',
                      color: msg.sender === 'user' ? '#0C0F12' : 'var(--text-color)',
                      fontSize: '0.85rem',
                      lineHeight: '1.6',
                      fontFamily: 'var(--font-body)'
                    }}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Typing Dot Animation */}
              {isTyping && (
                <div style={{ alignSelf: 'flex-start', display: 'flex', gap: '5px', padding: '10px' }}>
                  <div style={{ width: '6px', height: '6px', backgroundColor: 'var(--accent-color)', borderRadius: '50%', animation: 'bounceDot 1s infinite alternate' }} />
                  <div style={{ width: '6px', height: '6px', backgroundColor: 'var(--accent-color)', borderRadius: '50%', animation: 'bounceDot 1s infinite alternate 0.2s' }} />
                  <div style={{ width: '6px', height: '6px', backgroundColor: 'var(--accent-color)', borderRadius: '50%', animation: 'bounceDot 1s infinite alternate 0.4s' }} />
                  <style>{`
                    @keyframes bounceDot {
                      0% { transform: translateY(0); }
                      100% { transform: translateY(-5px); }
                    }
                  `}</style>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Suggestions list when typing has not started or as prompt helpers */}
            <div style={{ padding: '0 30px 15px 30px' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {SUGGESTIONS.map((sug, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(sug.text)}
                    style={{
                      background: 'rgba(255,255,255,0.02)',
                      border: '1px solid rgba(255,255,255,0.06)',
                      borderRadius: '20px',
                      padding: '6px 14px',
                      color: 'var(--text-secondary)',
                      fontSize: '0.7rem',
                      letterSpacing: '0.05em',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = 'var(--accent-color)';
                      e.currentTarget.style.color = 'var(--text-color)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                      e.currentTarget.style.color = 'var(--text-secondary)';
                    }}
                  >
                    <sug.icon size={12} style={{ color: 'var(--accent-color)' }} />
                    {sug.text}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Form */}
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputValue);
              }}
              style={{
                padding: '20px 30px 40px 30px',
                borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                display: 'flex',
                gap: '10px'
              }}
            >
              <input 
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about details, reservations, guides..."
                style={{
                  flex: 1,
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '25px',
                  padding: '12px 20px',
                  color: 'var(--text-color)',
                  fontSize: '0.85rem',
                  outline: 'none',
                  fontFamily: 'var(--font-body)'
                }}
              />
              <button 
                type="submit"
                style={{
                  background: 'var(--accent-color)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '42px',
                  height: '42px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: '#0C0F12'
                }}
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
