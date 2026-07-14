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
      className="chapter-container d-flex flex-column justify-content-between position-relative py-5 px-4"
      style={{ height: '100vh', backgroundColor: '#090B0D' }}
    >
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="fullscreen-video"
      >
        <source
          src="https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c02cba73d1e37510d32cb04a2d39893d&profile_id=139&oauth2_token_id=57447761"
          type="video/mp4"
        />
      </video>

      {/* Dark Cinematic Vignette */}
      <div 
        className="position-absolute w-100 h-100 top-0 start-0 z-0"
        style={{
          background: 'linear-gradient(180deg, #161B20 0%, rgba(9, 11, 13, 0.6) 50%, #090B0D 100%)',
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

      {/* Middle Section: Thank You message */}
      <div className="w-100 text-center my-auto position-relative" style={{ zIndex: 2 }}>
        <span className="d-block mb-3 text-muted text-uppercase" style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', letterSpacing: '0.3em' }}>
          Thank You.
        </span>
        <h2 
          className="text-uppercase m-0" 
          style={{ 
            fontSize: 'clamp(2rem, 5vw, 4.5rem)', 
            fontWeight: 200, 
            lineHeight: 1.3,
            letterSpacing: '0.1em'
          }}
        >
          We hope to welcome
          <span className="d-block" style={{ fontStyle: 'italic', fontFamily: 'var(--font-display)', fontWeight: 300, color: 'var(--accent-color)' }}>
            you soon.
          </span>
        </h2>

        {/* Return to top arrow */}
        <div className="mt-5">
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

      {/* Bottom Section: Luxury Contact Grid */}
      <div className="container position-relative pb-3" style={{ zIndex: 2 }}>
        <div className="row g-4 justify-content-between align-items-center border-top pt-4" style={{ borderColor: 'rgba(255,255,255,0.08) !important' }}>
          
          {/* Coordinates/Location */}
          <div className="col-md-3 text-start">
            <div className="d-flex align-items-center gap-2 mb-2 text-muted">
              <Compass size={14} />
              <span className="text-uppercase" style={{ fontSize: '0.65rem', letterSpacing: '0.15em' }}>Coordinates</span>
            </div>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-color)' }}>13.0827° N, 80.2707° E</span>
            <span className="d-block text-muted" style={{ fontSize: '0.75rem' }}>Sanctuary Valley Ridge, IN</span>
          </div>

          {/* Direct Relations */}
          <div className="col-md-3 text-start">
            <div className="d-flex align-items-center gap-2 mb-2 text-muted">
              <Phone size={14} />
              <span className="text-uppercase" style={{ fontSize: '0.65rem', letterSpacing: '0.15em' }}>Relations</span>
            </div>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-color)', display: 'block' }}>+1 (800) 555-0190</span>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-color)' }} className="d-flex align-items-center gap-2">
              <Mail size={12} /> info@aethelgard.com
            </span>
          </div>

          {/* Socials */}
          <div className="col-md-3 text-start">
            <div className="d-flex align-items-center gap-2 mb-2 text-muted">
              <Instagram size={14} />
              <span className="text-uppercase" style={{ fontSize: '0.65rem', letterSpacing: '0.15em' }}>Journal</span>
            </div>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noreferrer"
              className="clickable"
              style={{ fontSize: '0.85rem', color: 'var(--text-color)' }}
            >
              @aethelgard.retreat
            </a>
            <span className="d-block text-muted" style={{ fontSize: '0.75rem' }}>Visual Stillness Ledger</span>
          </div>

          {/* Legal / Copyright */}
          <div className="col-md-3 text-md-end text-start">
            <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }} className="d-block">
              © {new Date().getFullYear()} AETHELGARD.
            </span>
            <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.15)' }} className="d-block text-uppercase letter-spacing-1">
              Perfect Silence Reserved.
            </span>
          </div>

        </div>
      </div>
    </div>
  );
}
