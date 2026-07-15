import { Mail, Phone, Compass, ArrowUp } from 'lucide-react';

const Instagram = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="16"
    height="16"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export default function Chapter10_Final() {
  const handleScrollTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div 
      id="chapter-10"
      className="chapter-container d-flex flex-column justify-content-between position-relative py-5 px-4"
      style={{ height: '100vh', backgroundColor: 'var(--bg-color)' }}
    >
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="fullscreen-video"
        style={{ opacity: 0.85 }}
      >
        <source
          src="https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c02cba73d1e37510d32cb04a2d39893d&profile_id=139&oauth2_token_id=57447761"
          type="video/mp4"
        />
      </video>

      {/* Light Cinematic Vignette */}
      <div 
        className="position-absolute w-100 h-100 top-0 start-0 z-0"
        style={{
          background: 'linear-gradient(180deg, var(--surface-color) 0%, rgba(252, 251, 248, 0.25) 50%, var(--bg-color) 100%)',
          pointerEvents: 'none'
        }}
      />

      {/* Top Section: Empty or Branding spacer */}
      <div className="w-100 text-center pt-4 position-relative" style={{ zIndex: 2 }}>
        <span 
          style={{ 
            fontFamily: 'var(--font-body)', 
            fontSize: '0.75rem', 
            letterSpacing: '0.4em', 
            textTransform: 'uppercase', 
            color: 'var(--accent-color)', 
            opacity: 0.8 
          }}
        >
          A E T H E L G A R D
        </span>
      </div>

      {/* Middle Section: Thank You message (wrapped in dark glassmorphism card) */}
      <div className="w-100 text-center my-auto position-relative" style={{ zIndex: 2 }}>
        <div 
          className="glass-panel-dark p-4 p-md-5 mx-auto"
          style={{ maxWidth: '600px', border: '1px solid rgba(199, 154, 59, 0.25)', color: '#FCFBF8', margin: '0 20px' }}
        >
          <span className="d-block mb-3 text-uppercase" style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', letterSpacing: '0.3em', color: 'rgba(252, 251, 248, 0.6)' }}>
            Thank You.
          </span>
          <h2 
            className="text-uppercase m-0" 
            style={{ 
              fontSize: 'clamp(1.8rem, 4vw, 3rem)', 
              fontWeight: 200, 
              lineHeight: 1.3,
              letterSpacing: '0.1em',
              color: '#FCFBF8'
            }}
          >
            We hope to welcome
            <span className="d-block" style={{ fontStyle: 'italic', fontFamily: 'var(--font-display)', fontWeight: 300, color: 'var(--accent-color)' }}>
              you soon.
            </span>
          </h2>

          {/* Return to top arrow */}
          <div className="mt-4">
            <button 
              onClick={handleScrollTop}
              className="btn-escape clickable"
              style={{ borderRadius: '50%', width: '56px', height: '56px', padding: 0 }}
              title="Return to the Beginning"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Section: Luxury Contact Grid (wrapped in floating dark glassmorphism bar) */}
      <div className="container position-relative pb-3" style={{ zIndex: 2 }}>
        <div 
          className="glass-panel-dark p-4 row g-4 justify-content-between align-items-center" 
          style={{ border: '1px solid rgba(199, 154, 59, 0.2)', margin: '0', padding: '24px 30px' }}
        >
          
          {/* Coordinates/Location */}
          <div className="col-md-3 text-start">
            <div className="d-flex align-items-center gap-2 mb-2 text-muted" style={{ color: 'rgba(252, 251, 248, 0.5) !important' }}>
              <Compass size={14} style={{ color: 'rgba(252, 251, 248, 0.5)' }} />
              <span className="text-uppercase" style={{ fontSize: '0.65rem', letterSpacing: '0.15em', color: 'rgba(252, 251, 248, 0.5)' }}>Coordinates</span>
            </div>
            <span style={{ fontSize: '0.85rem', color: '#FCFBF8', fontWeight: 500 }}>13.0827° N, 80.2707° E</span>
            <span className="d-block" style={{ fontSize: '0.75rem', color: 'rgba(252, 251, 248, 0.6)' }}>Sanctuary Valley Ridge, IN</span>
          </div>

          {/* Direct Relations */}
          <div className="col-md-3 text-start">
            <div className="d-flex align-items-center gap-2 mb-2 text-muted" style={{ color: 'rgba(252, 251, 248, 0.5) !important' }}>
              <Phone size={14} style={{ color: 'rgba(252, 251, 248, 0.5)' }} />
              <span className="text-uppercase" style={{ fontSize: '0.65rem', letterSpacing: '0.15em', color: 'rgba(252, 251, 248, 0.5)' }}>Relations</span>
            </div>
            <span style={{ fontSize: '0.85rem', color: '#FCFBF8', display: 'block', fontWeight: 500 }}>+1 (800) 555-0190</span>
            <span style={{ fontSize: '0.85rem', color: 'var(--accent-color)' }} className="d-flex align-items-center gap-2">
              <Mail size={12} /> info@aethelgard.com
            </span>
          </div>

          {/* Socials */}
          <div className="col-md-3 text-start">
            <div className="d-flex align-items-center gap-2 mb-2 text-muted" style={{ color: 'rgba(252, 251, 248, 0.5) !important' }}>
              <Instagram size={14} style={{ color: 'rgba(252, 251, 248, 0.5)' }} />
              <span className="text-uppercase" style={{ fontSize: '0.65rem', letterSpacing: '0.15em', color: 'rgba(252, 251, 248, 0.5)' }}>Journal</span>
            </div>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noreferrer"
              className="clickable text-decoration-none"
              style={{ fontSize: '0.85rem', color: '#FCFBF8', fontWeight: 500 }}
            >
              @aethelgard.retreat
            </a>
            <span className="d-block" style={{ fontSize: '0.75rem', color: 'rgba(252, 251, 248, 0.6)' }}>Visual Stillness Ledger</span>
          </div>

          {/* Legal / Copyright */}
          <div className="col-md-3 text-md-end text-start">
            <span style={{ fontSize: '0.7rem', color: 'rgba(252, 251, 248, 0.7)' }} className="d-block">
              © {new Date().getFullYear()} AETHELGARD.
            </span>
            <span style={{ fontSize: '0.6rem', color: 'rgba(199, 154, 59, 0.6)' }} className="d-block text-uppercase letter-spacing-1 mt-1">
              Perfect Silence Reserved.
            </span>
          </div>

        </div>
      </div>
    </div>
  );
}
