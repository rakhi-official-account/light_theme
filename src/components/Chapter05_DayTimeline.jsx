import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const TIMELINE_STEPS = [
  { time: '06:00', label: 'Sunrise', desc: 'Watch golden mist lift from the valley floors as pine scent fills the crisp morning air.', img: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=80' },
  { time: '08:30', label: 'Breakfast', desc: 'Slow-fermented organic sourdough, wild honeycomb, and freshly pressed forest berries.', img: 'https://images.unsplash.com/photo-1496412705862-a0088f16f791?auto=format&fit=crop&w=1200&q=80' },
  { time: '10:00', label: 'Coffee', desc: 'Single-origin beans roasted and brewed by hand. Warm steam rising in the quiet sunroom.', img: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1200&q=80' },
  { time: '11:30', label: 'Nature Walk', desc: 'Muted moss trails, towering fir branches, and direct connection with untouched paths.', img: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80' },
  { time: '13:00', label: 'Lunch', desc: 'Heirloom wild greens and cold garden gazpacho served on custom-molded grey stoneware.', img: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1200&q=80' },
  { time: '15:30', label: 'Pool Refresh', desc: 'Immerse in mineral waters fed by cold springs, looking out over the mountain pass.', img: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80' },
  { time: '18:00', label: 'Sunset Silence', desc: 'An absolute stillness settle across the peaks as the sun falls beneath the cloud line.', img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80' },
  { time: '20:00', label: 'Campfire Gathering', desc: 'sunken stone amphitheater, crackling cedar logs, and shared stories under the first stars.', img: 'https://images.unsplash.com/photo-1537225228614-56cc3556d7ed?auto=format&fit=crop&w=1200&q=80' },
  { time: '21:30', label: 'Feast Dinner', desc: 'Local charcoal grills, robust mountain herbs, and premium wine pairings under soft candlelight.', img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80' },
  { time: '23:00', label: 'Stargazing Night', desc: 'Perfect dark skies. Lay on heated stones and gaze up into the unfiltered spiral of the cosmos.', img: 'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&w=1200&q=80' }
];

export default function Chapter05_DayTimeline() {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(() => {
    const totalSteps = TIMELINE_STEPS.length;
    
    // Pin the root container directly
    ScrollTrigger.create({
      trigger: containerRef.current,
      pin: true,
      start: 'top top',
      end: `+=${totalSteps * 80}vh`, // Height of scroll duration
      scrub: 0.5,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const index = Math.min(
          Math.floor(self.progress * totalSteps),
          totalSteps - 1
        );
        setActiveIndex((prev) => (prev !== index ? index : prev));
      }
    });
  }, { scope: containerRef });

  return (
    <div 
      ref={containerRef} 
      id="chapter-05"
      className="chapter-container"
      style={{ height: '100vh', backgroundColor: '#090B0D', overflow: 'hidden' }}
    >
      {/* Background Crossfading Images */}
      <div className="position-absolute w-100 h-100 top-0 start-0 z-0">
        {TIMELINE_STEPS.map((step, idx) => (
          <div
            key={idx}
            className="position-absolute w-100 h-100 top-0 start-0"
            style={{
              backgroundImage: `url(${step.img})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: activeIndex === idx ? 0.65 : 0,
              transform: activeIndex === idx ? 'scale(1.02)' : 'scale(1.0)',
              transition: 'opacity 1.2s cubic-bezier(0.25, 1, 0.5, 1), transform 4s cubic-bezier(0.25, 1, 0.5, 1)'
            }}
          />
        ))}
        {/* Soft Editorial Vignette */}
        <div 
          className="position-absolute w-100 h-100 top-0 start-0"
          style={{
            background: 'linear-gradient(90deg, rgba(9, 11, 13, 0.95) 0%, rgba(9, 11, 13, 0.5) 50%, rgba(9, 11, 13, 0.9) 100%)',
            pointerEvents: 'none',
            zIndex: 1
          }}
        />
      </div>

      {/* Inner Flexbox Centering (Restricts flex alignments inside the standard block container) */}
      <div 
        className="w-100 h-100 d-flex align-items-center position-relative z-1" 
        style={{ pointerEvents: 'none' }}
      >
        <div className="container position-relative" style={{ pointerEvents: 'none' }}>
          <div className="row justify-content-between align-items-center">
            
            {/* Left Side: Editorial Typography & Content */}
            <div className="col-lg-6 text-start" style={{ pointerEvents: 'auto' }}>
              <span className="chapter-number">Chapter 05 / A Day Here</span>
              <div className="d-flex align-items-baseline gap-4 mb-3">
                <span 
                  className="font-display" 
                  style={{ 
                    fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', 
                    fontWeight: 200, 
                    color: 'var(--accent-color)'
                  }}
                >
                  {TIMELINE_STEPS[activeIndex].time}
                </span>
                <h2 className="display-4 text-uppercase m-0" style={{ fontWeight: 300, letterSpacing: '0.05em' }}>
                  {TIMELINE_STEPS[activeIndex].label}
                </h2>
              </div>
              
              <p 
                className="chapter-desc"
                style={{ 
                  fontSize: '1.2rem', 
                  lineHeight: '1.8', 
                  color: 'var(--text-color)',
                  opacity: 0.95,
                  transition: 'opacity 0.6s ease'
                }}
              >
                {TIMELINE_STEPS[activeIndex].desc}
              </p>
            </div>

            {/* Right Side: Timeline Steps indicator */}
            <div className="col-lg-4 d-none d-lg-block" style={{ pointerEvents: 'auto' }}>
              <div className="position-relative ps-5" style={{ borderLeft: '1px solid rgba(255,255,255,0.06)' }}>
                {/* Animated vertical track progress line */}
                <div 
                  className="position-absolute start-0 top-0 w-1" 
                  style={{ 
                    height: `${(activeIndex / (TIMELINE_STEPS.length - 1)) * 100}%`,
                    width: '2px',
                    backgroundColor: 'var(--accent-color)',
                    transition: 'height 0.6s ease',
                    left: '-1px'
                  }} 
                />
                
                <div className="d-flex flex-column gap-3">
                  {TIMELINE_STEPS.map((step, idx) => (
                    <div 
                      key={idx} 
                      className={`timeline-item d-flex align-items-center gap-3 clickable ${activeIndex === idx ? 'active' : ''}`}
                      onClick={() => {
                        const trigger = ScrollTrigger.getAll().find(st => st.trigger === containerRef.current);
                        if (trigger) {
                          const scrollPos = trigger.start + (idx / TIMELINE_STEPS.length) * (trigger.end - trigger.start) + 15;
                          window.scrollTo({ top: scrollPos, behavior: 'smooth' });
                        }
                      }}
                      style={{ 
                        opacity: activeIndex === idx ? 1 : 0.25, 
                        transition: 'opacity 0.6s ease',
                        transform: activeIndex === idx ? 'translateX(5px)' : 'translateX(0)',
                        willChange: 'opacity, transform',
                        pointerEvents: 'auto',
                        cursor: 'pointer'
                      }}
                    >
                      <span 
                        style={{ 
                          fontFamily: 'var(--font-body)', 
                          fontSize: '0.75rem', 
                          fontWeight: activeIndex === idx ? 500 : 300,
                          letterSpacing: '0.15em',
                          color: activeIndex === idx ? 'var(--accent-color)' : 'var(--text-color)'
                        }}
                      >
                        {step.time}
                      </span>
                      <span 
                        style={{ 
                          fontFamily: 'var(--font-display)', 
                          fontSize: '0.95rem',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em'
                        }}
                      >
                        {step.label}
                      </span>
                    </div>
                  ))}
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
