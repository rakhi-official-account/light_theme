import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useAudio } from '../context/AudioContext';
import { Volume2, VolumeX } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Chapter06_ExperienceNature() {
  const containerRef = useRef(null);
  const bgRef = useRef(null);
  const titleRef = useRef(null);
  const { isPlaying, toggleMute } = useAudio();

  useGSAP(() => {
    // Parallax background image translate
    gsap.fromTo(bgRef.current,
      { yPercent: -15 },
      {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        }
      }
    );

    // Text parallax scale/fade
    gsap.fromTo(titleRef.current,
      { scale: 0.95, opacity: 0.5 },
      {
        scale: 1.05,
        opacity: 1,
        ease: 'power1.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 60%',
          end: 'bottom 20%',
          scrub: true
        }
      }
    );
  }, { scope: containerRef });

  return (
    <div 
      id="chapter-06"
      ref={containerRef} 
      className="chapter-container d-flex align-items-center justify-content-center position-relative"
      style={{ height: '100vh', backgroundColor: 'var(--bg-color)', overflow: 'hidden' }}
    >
      {/* Parallax Background */}
      <div 
        ref={bgRef}
        className="position-absolute w-100 h-130 top-0 start-0 z-0"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1800&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '130%',
          top: '-15%',
          opacity: 0.85
        }}
      />
      {/* Light organic gradient vignette */}
      <div 
        className="position-absolute w-100 h-100 top-0 start-0"
        style={{
          background: 'linear-gradient(180deg, var(--bg-color) 0%, rgba(252, 251, 248, 0.25) 50%, var(--bg-color) 100%)',
          zIndex: 1
        }}
      />

      <div className="container position-relative text-center px-4" style={{ zIndex: 2 }}>
        <div 
          className="glass-panel-light p-4 p-md-5 mx-auto"
          style={{ maxWidth: '680px', border: '1px solid var(--border-color)' }}
        >
          <span className="chapter-number mb-2 d-block">Chapter 06 / The Elements</span>
          
          <div ref={titleRef} className="my-4">
            <h2 
              className="text-uppercase m-0" 
              style={{ 
                fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', 
                fontWeight: 200, 
                lineHeight: 1.1,
                letterSpacing: '0.1em'
              }}
            >
              Experience
              <span className="d-block" style={{ fontStyle: 'italic', fontFamily: 'var(--font-display)', fontWeight: 300, color: 'var(--accent-color)' }}>
                Stillness.
              </span>
            </h2>
          </div>

          {/* Sensory Sound Activator */}
          <div className="d-flex flex-column align-items-center mt-4">
            <p className="chapter-desc text-center mb-4" style={{ maxWidth: '500px', color: 'var(--text-color)', fontSize: '1rem' }}>
              Shut your eyes. Listen to the mountain wind and forest canopy breathing around you.
            </p>
            
            <button
              onClick={toggleMute}
              className={isPlaying ? "btn-escape-secondary clickable d-flex align-items-center gap-3" : "btn-escape clickable d-flex align-items-center gap-3"}
              style={{
                padding: '1rem 2.2rem'
              }}
            >
              {isPlaying ? (
                <>
                  <VolumeX size={16} className="text-muted" />
                  <span>Mute Forest Stream</span>
                </>
              ) : (
                <>
                  <Volume2 size={16} style={{ color: '#FFFFFF' }} />
                  <span>Hear the Sanctuary</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
