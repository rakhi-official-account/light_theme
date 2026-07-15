import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const VILLAS = [
  {
    id: '01',
    name: 'Hinoki Pavilion',
    style: 'Japanese Minimalist',
    details: 'Constructed entirely from fragrant, sustainably harvested Japanese cypress. Features a private, semi-outdoor hinoki bath (onsen) fed by volcanic spring waters.',
    size: '140 m²',
    capacity: '2 Guests',
    view: 'Misty Valley & Pine Canopy',
    image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1800&q=85'
  },
  {
    id: '02',
    name: 'Komorebi Shelter',
    style: 'Modern Architectural',
    details: 'Framed in dark architectural concrete and brushed basalt. Design guides the sunlight (komorebi) through overhead louvers, projecting shifting forest silhouettes across the floor.',
    size: '180 m²',
    capacity: '2 Guests',
    view: 'Sunrise Ridge & Ravine',
    image: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1800&q=85'
  },
  {
    id: '03',
    name: 'Moss Canopy Loft',
    style: 'Organic Nature-Integrated',
    details: 'Suspended six meters above the forest floor on steel branches. Designed around ancient living oaks, featuring glass floors looking down into rich moss beds below.',
    size: '120 m²',
    capacity: '2 Guests',
    view: 'Sunlit Forest Canopy',
    image: 'https://images.unsplash.com/photo-1508333706533-1ab43ecb1606?auto=format&fit=crop&w=1800&q=85'
  }
];

export default function Chapter04_Villas() {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(() => {
    const totalVillas = VILLAS.length;
    
    // Pin the root container directly
    ScrollTrigger.create({
      trigger: containerRef.current,
      pin: true,
      start: 'top top',
      end: `+=${totalVillas * 80}vh`, // Pinned scroll duration
      scrub: 0.5,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const index = Math.min(
          Math.floor(self.progress * totalVillas),
          totalVillas - 1
        );
        setActiveIndex((prev) => (prev !== index ? index : prev));
      }
    });
  }, { scope: containerRef });

  return (
    <div 
      ref={containerRef} 
      id="chapter-04" 
      className="chapter-container drag-zone" 
      data-cursor-text="SCROLL"
      style={{ height: '100vh', backgroundColor: 'var(--bg-color)', overflow: 'hidden' }}
    >
      {/* Background Crossfading Images */}
      <div className="position-absolute w-100 h-100 top-0 start-0 z-0">
        {VILLAS.map((villa, idx) => (
          <div
            key={villa.id}
            className="position-absolute w-100 h-100 top-0 start-0"
            style={{
              backgroundImage: `url(${villa.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: activeIndex === idx ? 0.85 : 0,
              transform: activeIndex === idx ? 'scale(1.02)' : 'scale(1.0)',
              transition: 'opacity 1.2s cubic-bezier(0.25, 1, 0.5, 1), transform 4s cubic-bezier(0.25, 1, 0.5, 1)'
            }}
          />
        ))}
        {/* Soft Editorial Double-Sided Overlay for absolute readability */}
        <div 
          className="position-absolute w-100 h-100 top-0 start-0"
          style={{
            background: 'linear-gradient(90deg, rgba(252, 251, 248, 0.3) 0%, rgba(252, 251, 248, 0.15) 50%, rgba(252, 251, 248, 0.3) 100%)',
            zIndex: 1
          }}
        />
      </div>

      {/* Inner Flexbox Centering (Restricts flex alignments inside the standard block container) */}
      <div 
        className="w-100 h-100 d-flex align-items-center position-relative z-1" 
        style={{ pointerEvents: 'none' }}
      >
        <div className="container h-100 d-flex align-items-center" style={{ pointerEvents: 'none' }}>
          <div className="row w-100 align-items-center">
            
            {/* Left Side: Title & Info */}
            <div className="col-lg-6 text-start" style={{ pointerEvents: 'auto' }}>
              <div 
                className="glass-panel-light p-4 p-md-5"
                style={{ border: '1px solid var(--border-color)' }}
              >
                <span className="chapter-number mb-2">Chapter 04 / Sanctuary Choice</span>
                <div className="d-flex align-items-baseline gap-4 mb-2">
                  <span 
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '3rem',
                      color: 'var(--accent-color)',
                      opacity: 0.6
                    }}
                  >
                    {VILLAS[activeIndex].id}
                  </span>
                  <h2 className="display-3 text-uppercase m-0" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 300, letterSpacing: '0.05em' }}>
                    {VILLAS[activeIndex].name}
                  </h2>
                </div>
                <span 
                  className="d-block mb-4" 
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.8rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'var(--accent-color)'
                  }}
                >
                  {VILLAS[activeIndex].style}
                </span>
                
                <p className="chapter-desc mb-4" style={{ fontSize: '0.95rem', lineHeight: '1.7', color: 'var(--text-color)' }}>
                  {VILLAS[activeIndex].details}
                </p>

                {/* Specifications Grid */}
                <div className="row g-3 mb-4 border-top border-bottom py-3" style={{ borderColor: 'var(--border-color)' }}>
                  <div className="col-4">
                    <span className="d-block text-muted text-uppercase mb-1" style={{ fontSize: '0.6rem', letterSpacing: '0.1em' }}>Surface Area</span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-color)', fontWeight: 500 }}>{VILLAS[activeIndex].size}</span>
                  </div>
                  <div className="col-4">
                    <span className="d-block text-muted text-uppercase mb-1" style={{ fontSize: '0.6rem', letterSpacing: '0.1em' }}>Capacity</span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-color)', fontWeight: 500 }}>{VILLAS[activeIndex].capacity}</span>
                  </div>
                  <div className="col-4">
                    <span className="d-block text-muted text-uppercase mb-1" style={{ fontSize: '0.6rem', letterSpacing: '0.1em' }}>View Perspective</span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-color)', fontWeight: 500 }}>{VILLAS[activeIndex].view}</span>
                  </div>
                </div>

                <a 
                  href="#booking"
                  className="btn-escape clickable"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('chapter-09')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Select Pavilion
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* Right Side: Floating active indicator list */}
        <div 
          className="position-absolute end-0 top-50 translate-middle-y m-4 m-md-5 p-4 d-none d-lg-flex flex-column gap-3 align-items-center z-2 glass-panel-light"
          style={{ pointerEvents: 'auto', border: '1px solid var(--border-color)', minWidth: '180px' }}
        >
          {VILLAS.map((v, i) => (
            <div 
              key={v.id}
              className="d-flex align-items-center gap-3 clickable"
              onClick={() => {
                const trigger = ScrollTrigger.getAll().find(st => st.trigger === containerRef.current);
                if (trigger) {
                  const scrollPos = trigger.start + (i / VILLAS.length) * (trigger.end - trigger.start) + 10;
                  window.scrollTo({ top: scrollPos, behavior: 'smooth' });
                }
              }}
              style={{ opacity: activeIndex === i ? 1 : 0.55, transition: 'var(--transition-fast)' }}
            >
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: activeIndex === i ? 'var(--accent-color)' : 'var(--text-color)' }}>{v.name}</span>
              <div 
                style={{ 
                  width: activeIndex === i ? '24px' : '8px', 
                  height: '2px', 
                  backgroundColor: activeIndex === i ? 'var(--accent-color)' : 'var(--text-color)',
                  transition: 'var(--transition-medium)'
                }} 
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
