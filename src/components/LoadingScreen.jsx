import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAudio } from '../context/AudioContext';

export default function LoadingScreen({ onLoaded }) {
  const [started, setStarted] = useState(false);
  const [fadedOut, setFadedOut] = useState(false);
  const { startAudio } = useAudio();

  const handleStart = () => {
    setStarted(true);
    startAudio();

    // After logo animation finishes (e.g. 3.5 seconds), fade out the screen
    setTimeout(() => {
      setFadedOut(true);
      setTimeout(() => {
        onLoaded();
      }, 1500); // Allow fadeout animation to complete
    }, 3500);
  };

  return (
    <AnimatePresence>
      {!fadedOut && (
        <motion.div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex flex-column align-items-center justify-content-center"
          style={{
            backgroundColor: 'var(--bg-color)',
            zIndex: 99999,
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: [0.25, 1, 0.5, 1] }}
        >
          {/* Subtle noise pattern overlay for organic premium feel */}
          <div 
            className="position-absolute w-100 h-100 top-0 start-0" 
            style={{
              opacity: 0.03,
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
              pointerEvents: 'none'
            }}
          />

          {!started ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
              className="text-center"
            >
              <h2 
                className="mb-4"
                style={{
                  fontFamily: 'var(--font-display)',
                  color: 'var(--text-color)',
                  fontWeight: 300,
                  letterSpacing: '0.25em',
                  fontSize: '1.8rem',
                  textTransform: 'uppercase'
                }}
              >
                You've arrived.
              </h2>
              
              <button 
                onClick={handleStart}
                className="btn-escape clickable"
                style={{
                  fontSize: '0.75rem',
                  border: '1px solid var(--accent-color)',
                  padding: '1rem 2.5rem'
                }}
              >
                Enter the Sanctuary
              </button>
            </motion.div>
          ) : (
            <div className="text-center position-relative">
              {/* Premium Luxury Logo Animating */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
                className="mb-4"
              >
                <h1 
                  style={{
                    fontFamily: 'var(--font-display)',
                    letterSpacing: '0.45em',
                    fontSize: 'clamp(1.8rem, 4vw, 3rem)',
                    color: 'var(--accent-color)',
                    textTransform: 'uppercase',
                    fontWeight: 300
                  }}
                >
                  AETHELGARD
                </h1>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.4, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.75rem',
                  letterSpacing: '0.3em',
                  color: 'var(--text-secondary)',
                  textTransform: 'uppercase',
                  marginTop: '15px'
                }}
              >
                Listening to the silence...
              </motion.div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
