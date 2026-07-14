import React, { useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';

const MEMORIES = [
  {
    id: 1,
    img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=85',
    title: 'The Rain Canopy',
    story: 'We slept with the balcony doors wide open. The sound of rain falling on the cedar canopy was the only song we needed.',
    author: 'Elena & Lucas',
    date: 'Autumn Equinox'
  },
  {
    id: 2,
    img: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=85',
    title: 'Warm Hearth',
    story: 'Spent four hours reading by the bonfire hearth. No phones, no schedules, just charcoal tea and cold wind blowing through the pines.',
    author: 'Kaito S.',
    date: 'November Dusk'
  },
  {
    id: 3,
    img: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=85',
    title: 'Sunrise Steam',
    story: 'Waking up at 06:00 is easy here. Watching the golden morning mist roll off the spring-fed pool is a memory I will keep forever.',
    author: 'Clara M.',
    date: 'Summer Dawn'
  },
  {
    id: 4,
    img: 'https://images.unsplash.com/photo-1475518845976-0fd87b7e4e5d?auto=format&fit=crop&w=600&q=85',
    title: 'Forest Wanderer',
    story: 'The paths lead nowhere, and that is precisely the point. We walked until the light filtered gold through the maples.',
    author: 'The Jenkins Family',
    date: 'Midsummer Solstice'
  }
];

function Card({ item, index, activeIndex, onSwipe }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Translate motion values into rotate and opacity effects
  const rotate = useTransform(x, [-150, 150], [-12, 12]);
  const opacity = useTransform(x, [-150, 0, 150], [0.5, 1, 0.5]);

  const isTop = index === activeIndex;

  const handleDragEnd = (event, info) => {
    // If dragged past 120px horizontally, trigger swipe callback
    if (Math.abs(info.offset.x) > 120) {
      onSwipe();
    }
  };

  // Stack rotation offsets for realism
  const rotateOffset = (index - activeIndex) * 3;
  const yOffset = (index - activeIndex) * -6;

  return (
    <motion.div
      drag={isTop}
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      onDragEnd={handleDragEnd}
      style={{
        x,
        y,
        rotate: isTop ? rotate : rotateOffset,
        y: isTop ? y : yOffset,
        zIndex: MEMORIES.length - index + activeIndex,
        pointerEvents: isTop ? 'auto' : 'none',
        opacity: index < activeIndex ? 0 : 1,
        transition: isTop ? 'none' : 'transform 0.5s ease, opacity 0.5s ease'
      }}
      className="polaroid-card clickable"
    >
      <div className="polaroid-img-wrapper">
        <img src={item.img} alt={item.title} className="polaroid-img" />
      </div>
      <h4 className="polaroid-handwritten">{item.title}</h4>
      <p className="polaroid-note">"{item.story}"</p>
      
      <div 
        className="d-flex justify-content-between align-items-center w-100 position-absolute px-4 start-0"
        style={{
          bottom: '15px',
          fontFamily: 'var(--font-body)',
          fontSize: '0.6rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: '#8A8175'
        }}
      >
        <span>{item.author}</span>
        <span>{item.date}</span>
      </div>
    </motion.div>
  );
}

export default function Chapter07_Memories() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleSwipe = () => {
    // Increment activeIndex and wrap around to cycle cards infinitely
    setActiveIndex((prev) => (prev + 1) % MEMORIES.length);
  };

  return (
    <div 
      id="chapter-07" 
      className="chapter-container d-flex flex-column align-items-center justify-content-center py-5 px-4"
      style={{ backgroundColor: '#161B20' }}
    >
      <div className="container text-center">
        <span className="chapter-number">Chapter 07 / Whispers of Guests</span>
        <h2 className="display-4 text-uppercase mb-3" style={{ fontWeight: 300, letterSpacing: '0.15em' }}>
          Guest Memories
        </h2>
        <p className="chapter-desc mx-auto mb-5" style={{ maxWidth: '600px' }}>
          Real moments captured by those who arrived seeking silence and left fully restored.
        </p>

        {/* Polaroid stacked deck */}
        <div className="polaroid-stack-container drag-zone" data-cursor-text="SWIPE CARD">
          {MEMORIES.map((item, idx) => (
            <Card
              key={item.id}
              item={item}
              index={idx}
              activeIndex={activeIndex}
              onSwipe={handleSwipe}
            />
          ))}
        </div>

        {/* Helper instructions for clickers */}
        <div className="mt-4">
          <button 
            onClick={handleSwipe}
            className="btn-escape clickable"
            style={{ padding: '0.6rem 2rem', fontSize: '0.7rem', border: '1px solid rgba(255,255,255,0.1)' }}
          >
            Cycle Next Memory
          </button>
        </div>

      </div>
    </div>
  );
}
