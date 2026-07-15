import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const LOCATIONS = [
  {
    title: 'The Stone Garden',
    subtitle: 'Part 01',
    description: 'Crushed grey granite walkways wind through manicured Japanese maples and moss-covered stones. A silent transition from the outside world.',
    image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=80'
  },
  {
    title: 'The Glass Reception',
    subtitle: 'Part 02',
    description: 'A completely open floor plan framed by floor-to-ceiling glass. Boundaries between architectural mastery and forest wilderness dissolve entirely.',
    image: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1200&q=80'
  },
  {
    title: 'Private Pavilions',
    subtitle: 'Part 03',
    description: 'Cantilevered timber structures nestled securely into the slope. Designed to breathe with the winds of the valley.',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80'
  },
  {
    title: 'The Infinity Pool',
    subtitle: 'Part 04',
    description: 'Spring-fed emerald waters that flow over the edge of the cliff, merging with the distant misty horizon.',
    image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80'
  },
  {
    title: 'The Hearth Dining',
    subtitle: 'Part 05',
    description: 'A wood-fired kitchen celebrating seasonal, organic ingredients sourced within ten miles of the property.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80'
  },
  {
    title: 'The Bonfire Hearth',
    subtitle: 'Part 06',
    description: 'A sunken stone amphitheater surrounding a roaring cedar fire. Shares stories, local spirits, and clear starry skies.',
    image: 'https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&w=1200&q=80'
  },
  {
    title: 'The Ancient Forest',
    subtitle: 'Part 07',
    description: 'Preserved pathways leading deep into centuries-old pine groves. A literal escape into untouched tranquility.',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80'
  }
];

export default function Chapter03_Walkthrough() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useGSAP(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    
    const getScrollDistance = () => track.scrollWidth - window.innerWidth;

    ScrollTrigger.create({
      trigger: section,
      pin: true,
      scrub: 0.8,
      start: 'top top',
      end: () => `+=${getScrollDistance()}`,
      invalidateOnRefresh: true,
      animation: gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: 'none',
      })
    });
  }, { scope: sectionRef });

  return (
    <section 
      id="chapter-03"
      ref={sectionRef} 
      style={{ overflow: 'hidden' }}
    >
      <div 
        ref={trackRef}
        style={{
          display: 'flex',
          flexWrap: 'nowrap',
          width: 'max-content',
          height: '100vh',
        }}
      >
        {/* Intro slide */}
        <div 
          style={{
            width: '100vw',
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            backgroundColor: 'var(--bg-color)',
            flexShrink: 0,
          }}
        >
          <span className="chapter-number">Chapter 03</span>
          <h2 className="display-3" style={{ fontFamily: 'var(--font-display)', fontWeight: 200, letterSpacing: '0.1em' }}>
            A Walk Through
            <span className="d-block" style={{ fontStyle: 'italic', fontSize: '0.6em', color: 'var(--text-secondary)' }}>
              The Grounds.
            </span>
          </h2>
          <p style={{ maxWidth: '500px', marginTop: '2rem', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Scroll to walk through the property and let each space reveal itself.
          </p>
          <div style={{ marginTop: '3rem', display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-secondary)' }}>
            <span style={{ fontSize: '0.7rem', letterSpacing: '0.25em', textTransform: 'uppercase' }}>Scroll to walk</span>
            <div style={{ width: '40px', height: '1px', backgroundColor: 'var(--accent-color)' }} />
            <span style={{ fontSize: '1.2rem' }}>→</span>
          </div>
        </div>

        {/* Location slides */}
        {LOCATIONS.map((loc, idx) => (
          <div 
            key={idx} 
            style={{
              width: '100vw',
              height: '100vh',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: idx % 2 === 0 ? 'var(--surface-color)' : 'var(--bg-color)',
              flexShrink: 0,
              padding: '0 5vw',
            }}
          >
            <div style={{ display: 'flex', gap: '5vw', alignItems: 'center', width: '100%', maxWidth: '1200px' }}>
              
              {/* Image */}
              <div style={{
                flex: '0 0 50%',
                height: 'clamp(280px, 50vh, 480px)',
                overflow: 'hidden',
                boxShadow: '0 20px 40px rgba(0,0,0,0.06)',
                border: '1px solid var(--border-color)',
              }}>
                <img 
                  src={loc.image} 
                  alt={loc.title}
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>

              {/* Text */}
              <div style={{ flex: 1 }}>
                <span style={{
                  fontSize: '0.7rem',
                  letterSpacing: '0.3em',
                  textTransform: 'uppercase',
                  color: 'var(--accent-color)',
                  display: 'block',
                  marginBottom: '1rem',
                }}>
                  {loc.subtitle}
                </span>
                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
                  fontWeight: 300,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  marginBottom: '1.5rem',
                  color: 'var(--text-color)',
                }}>
                  {loc.title}
                </h3>
                <p style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.95rem',
                  lineHeight: 1.8,
                  maxWidth: '400px',
                }}>
                  {loc.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
