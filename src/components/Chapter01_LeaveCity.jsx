import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function Chapter01_LeaveCity() {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const highwayRef = useRef(null);

  useGSAP(() => {
    // Reveal text on scroll
    gsap.fromTo(textRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          end: 'top 30%',
          scrub: true,
        }
      }
    );

    // Fade the highway out as user scrolls past
    gsap.to(highwayRef.current, {
      opacity: 0,
      scale: 0.85,
      scrollTrigger: {
        trigger: containerRef.current,
        start: '60% center',
        end: 'bottom top',
        scrub: true,
      }
    });
  }, { scope: containerRef });

  return (
    <div 
      id="chapter-01" 
      ref={containerRef} 
      className="chapter-container d-flex flex-column align-items-center justify-content-center px-4"
      style={{ backgroundColor: '#090B0D', minHeight: '100vh', paddingTop: '10vh', paddingBottom: '10vh' }}
    >
      <div className="container position-relative" style={{ zIndex: 2 }}>
        <div className="text-center mb-5">
          <span className="chapter-number">Chapter 01</span>
          <h2 
            ref={textRef}
            className="chapter-title-xl mb-4"
            style={{ fontWeight: 200 }}
          >
            Leave the City
            <span className="d-block text-muted" style={{ fontStyle: 'italic', fontFamily: 'var(--font-display)', fontSize: '0.65em' }}>
              Behind.
            </span>
          </h2>
          <p className="chapter-desc mx-auto mt-4" style={{ maxWidth: '600px' }}>
            Feel the weight of the pavement lift. The air grows cool, clean, and quiet as the industrial horizon gives way to pristine forests.
          </p>
        </div>

        {/* Perspectival highway representation */}
        <div ref={highwayRef} className="highway-container my-5">
          <div className="highway-perspective">
            <div className="highway-line" />
          </div>
          <div 
            className="position-absolute bottom-0 w-100 h-50"
            style={{ 
              background: 'linear-gradient(0deg, #090B0D 0%, transparent 100%)',
              pointerEvents: 'none'
            }}
          />
        </div>
      </div>
    </div>
  );
}
