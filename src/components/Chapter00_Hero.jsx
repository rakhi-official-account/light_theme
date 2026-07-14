import React from 'react';
import { motion } from 'framer-motion';

export default function Chapter00_Hero({ onBegin }) {
  return (
    <div className="chapter-container d-flex align-items-center justify-content-center">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="fullscreen-video"
      >
        <source
          src="https://player.vimeo.com/external/435674703.sd.mp4?s=7fdf2e80e340a6b7d5983c8de84e0306c3a16629&profile_id=165&oauth2_token_id=57447761"
          type="video/mp4"
        />
      </video>

      {/* Luxury Cinematic Vignette */}
      <div className="overlay-cinematic" />

      {/* Main Content */}
      <div className="position-relative text-center px-4" style={{ zIndex: 2 }}>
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

        <h1 className="mb-4" style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)', fontWeight: 300, lineHeight: 1.2 }}>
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
            style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300 }}
          >
            Discover Silence.
          </motion.span>
        </h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 2.2 }}
          className="mt-5"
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
        className="position-absolute bottom-0 start-0 p-5 d-none d-md-block text-start" 
        style={{ zIndex: 2, pointerEvents: 'none', opacity: 0.5 }}
      >
        <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
          Coordinates
        </div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', marginTop: '5px' }}>
          13.0827° N, 80.2707° E
        </div>
      </div>

      <div 
        className="position-absolute bottom-0 end-0 p-5 d-none d-md-block text-end" 
        style={{ zIndex: 2, pointerEvents: 'none', opacity: 0.5 }}
      >
        <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
          Altitude
        </div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', marginTop: '5px' }}>
          1,450 METERS
        </div>
      </div>
    </div>
  );
}
