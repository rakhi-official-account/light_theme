import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function Chapter02_Arrival() {
  const containerRef = useRef(null);
  const imgWrapperRef = useRef(null);
  const quoteRef = useRef(null);

  useGSAP(() => {
    // Elegant luxury clip-path reveal for the architecture image
    gsap.fromTo(imgWrapperRef.current,
      { clipPath: 'inset(15% 15% 15% 15% round 0px)' },
      {
        clipPath: 'inset(0% 0% 0% 0% round 0px)',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          end: 'top 20%',
          scrub: true,
        }
      }
    );

    // Floating parallax effect for the quote
    gsap.fromTo(quoteRef.current,
      { y: 80, opacity: 0 },
      {
        y: -40,
        opacity: 1,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 50%',
          end: 'bottom bottom',
          scrub: true
        }
      }
    );
  }, { scope: containerRef });

  return (
    <div 
      id="chapter-02"
      ref={containerRef} 
      className="chapter-container d-flex flex-column align-items-center justify-content-center py-5 px-4"
      style={{ minHeight: '120vh', overflow: 'hidden' }}
    >
      <div className="container position-relative">
        <div className="row justify-content-center align-items-center">
          
          <div className="col-lg-10 text-center mb-5">
            <span className="chapter-number">Chapter 02</span>
            <h2 className="display-4 text-uppercase mb-4" style={{ fontWeight: 300, letterSpacing: '0.15em' }}>
              Arrival
            </h2>
            <p className="chapter-desc mx-auto" style={{ maxWidth: '600px' }}>
              A sanctuary carved out of the natural rock, hidden between valleys. Take a breath. You are safe.
            </p>
          </div>

          <div className="col-lg-12 position-relative my-4">
            {/* Cinematic Image Reveal wrapper */}
            <div 
              ref={imgWrapperRef}
              className="hover-zoom-container position-relative w-100"
              style={{
                height: 'clamp(350px, 60vh, 700px)',
                backgroundColor: 'rgba(255,255,255,0.02)',
                willChange: 'clip-path'
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=1800&q=80"
                alt="Aethelgard Architectural Sanctuary"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
              <div 
                className="position-absolute w-100 h-100 top-0 start-0"
                style={{
                  background: 'linear-gradient(180deg, rgba(252, 251, 248, 0.15) 0%, rgba(252, 251, 248, 0.45) 100%)',
                  pointerEvents: 'none'
                }}
              />
            </div>

            {/* Floating Editorial Quote */}
            <div 
              ref={quoteRef}
              className="position-absolute glass-panel-light p-4 p-md-5 text-start"
              style={{
                bottom: '10%',
                right: '5%',
                maxWidth: '420px',
                zIndex: 5,
                border: '1px solid var(--border-color)'
              }}
            >
              <p 
                style={{ 
                  fontFamily: 'var(--font-display)', 
                  fontSize: '1.25rem', 
                  fontStyle: 'italic', 
                  color: 'var(--text-color)', 
                  lineHeight: '1.5',
                  marginBottom: '1rem' 
                }}
              >
                "Architecture is the learned game, correct and magnificent, of forms assembled in the light."
              </p>
              <span 
                style={{ 
                  fontFamily: 'var(--font-body)', 
                  fontSize: '0.65rem', 
                  letterSpacing: '0.2em', 
                  textTransform: 'uppercase',
                  color: 'var(--accent-color)'
                }}
              >
                — Tadao Ando Inspiration
              </span>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
