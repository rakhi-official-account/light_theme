import React from 'react';
import { motion } from 'framer-motion';

export default function Chapter00_Hero({ onBegin }) {
  return (
    <div id="chapter-00" className="chapter-container d-flex align-items-center justify-content-center">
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
          src="https://player.vimeo.com/external/435674703.sd.mp4?s=7fdf2e80e340a6b7d5983c8de84e0306c3a16629&profile_id=165&oauth2_token_id=57447761"
          type="video/mp4"
        />
      </video>

      {/* Luxury Cinematic Vignette */}
      <div className="overlay-cinematic" />

      {/* Main Content (Wrapped in localized glassmorphism panel) */}
      <div 
        className="position-relative text-center px-5 py-5 glass-panel-dark text-shadow-soft" 
        style={{ zIndex: 2, maxWidth: '680px', margin: '0 20px', border: '1px solid rgba(199, 154, 59, 0.2)' }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
        >
          <span 
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(0.7rem, 1.5vw, 0.9rem)',
              letterSpacing: '0.4em',
              textTransform: 'uppercase',
              color: 'var(--accent-color)',
              display: 'block',
              marginBottom: '1.5rem'
            }}
          >
            A E T H E L G A R D
          </span>
        </motion.div>

        <h1 className="mb-4" style={{ fontSize: 'clamp(2.2rem, 5.5vw, 4.8rem)', fontWeight: 300, lineHeight: 1.2, color: '#FCFBF8' }}>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 2, ease: [0.16, 1, 0.3, 1], delay: 1.0 }}
            className="d-block"
          >
            Escape the Noise.
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 2, ease: [0.16, 1, 0.3, 1], delay: 1.5 }}
            className="d-block"
            style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, color: 'var(--accent-color)' }}
          >
            Discover Silence.
          </motion.span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2, ease: [0.16, 1, 0.3, 1], delay: 1.8 }}
        >
          <p className="chapter-desc mx-auto mb-4" style={{ color: 'rgba(252, 251, 248, 0.8)', fontSize: '1rem', maxWidth: '480px' }}>
            A high-altitude sanctuary designed to restore visual, auditory, and mental clarity.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 2.2 }}
          className="mt-4"
        >
          <button
            onClick={onBegin}
            className="btn-escape clickable"
          >
            Begin Your Escape
          </button>
        </motion.div>
      </div>

      {/* Floating element coordinates overlay */}
      <div 
        className="position-absolute bottom-0 start-0 m-4 m-md-5 p-3 d-none d-md-block text-start glass-panel-dark" 
        style={{ zIndex: 2, pointerEvents: 'none', color: '#FCFBF8', border: '1px solid rgba(255, 255, 255, 0.05)', padding: '12px 20px' }}
      >
        <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(252, 251, 248, 0.6)' }}>
          Coordinates
        </div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', marginTop: '3px' }}>
          13.0827° N, 80.2707° E
        </div>
      </div>

      <div 
        className="position-absolute bottom-0 end-0 m-4 m-md-5 p-3 d-none d-md-block text-end glass-panel-dark" 
        style={{ zIndex: 2, pointerEvents: 'none', color: '#FCFBF8', border: '1px solid rgba(255, 255, 255, 0.05)', padding: '12px 20px' }}
      >
        <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(252, 251, 248, 0.6)' }}>
          Altitude
        </div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', marginTop: '3px' }}>
          1,450 METERS
        </div>
      </div>
    </div>
  );
}
