import React, { useState, useEffect } from 'react';

const NAV_ITEMS = [
  { label: 'Home', target: 'chapter-00' },
  { label: 'Grounds', target: 'chapter-03' },
  { label: 'Pavilions', target: 'chapter-04' },
  { label: 'Timeline', target: 'chapter-05' },
  { label: 'Stillness', target: 'chapter-06' },
  { label: 'Destination', target: 'chapter-08' },
  { label: 'Reserve', target: 'chapter-09' }
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('chapter-00');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -45% 0px', // Trigger when section occupies the core viewport
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.target);
      if (el) observer.observe(el);
    });

    return () => {
      NAV_ITEMS.forEach((item) => {
        const el = document.getElementById(item.target);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 9999,
        transition: 'background-color 0.4s ease, border-color 0.4s ease, backdrop-filter 0.4s ease, box-shadow 0.4s ease, padding 0.4s ease',
        backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.75)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(16px)' : 'none',
        WebkitBackdropFilter: isScrolled ? 'blur(16px)' : 'none',
        borderBottom: isScrolled ? '1px solid var(--border-color)' : '1px solid transparent',
        boxShadow: isScrolled ? '0 4px 20px rgba(0, 0, 0, 0.02)' : 'none',
        padding: isScrolled ? '15px 40px' : '25px 40px'
      }}
      className="d-flex align-items-center justify-content-between"
    >
      {/* Brand logo */}
      <a
        href="#chapter-00"
        onClick={(e) => handleNavClick(e, 'chapter-00')}
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.1rem',
          letterSpacing: '0.25em',
          fontWeight: 400,
          color: 'var(--text-color)',
          textDecoration: 'none',
          transition: 'color 0.3s'
        }}
        className="clickable"
      >
        AETHELGARD
      </a>

      {/* Nav items */}
      <div className="d-none d-md-flex align-items-center gap-4">
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.target;
          return (
            <a
              key={item.target}
              href={`#${item.target}`}
              onClick={(e) => handleNavClick(e, item.target)}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.75rem',
                fontWeight: 500,
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                color: isActive ? 'var(--accent-color)' : 'var(--text-color)',
                textDecoration: 'none',
                position: 'relative',
                padding: '8px 0',
                transition: 'color 0.3s'
              }}
              className="clickable"
              onMouseEnter={(e) => {
                if (!isActive) e.currentTarget.style.color = 'var(--accent-color)';
              }}
              onMouseLeave={(e) => {
                if (!isActive) e.currentTarget.style.color = 'var(--text-color)';
              }}
            >
              {item.label}
              
              {/* Elegant active link indicator */}
              <span
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  width: '100%',
                  height: '2px',
                  backgroundColor: 'var(--accent-color)',
                  transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                  transformOrigin: 'left',
                  transition: 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)'
                }}
              />
            </a>
          );
        })}
      </div>
    </nav>
  );
}
