import React, { useEffect, useState, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const followerRef = useRef(null);
  const textRef = useRef(null);
  const [hovering, setHovering] = useState(false);
  const [cursorText, setCursorText] = useState('');

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX: x, clientY: y } = e;
      
      // Position the small center dot
      if (dotRef.current) {
        dotRef.current.style.left = `${x}px`;
        dotRef.current.style.top = `${y}px`;
      }

      // Position the follower ring
      if (followerRef.current) {
        followerRef.current.style.left = `${x}px`;
        followerRef.current.style.top = `${y}px`;
      }

      // Position the text tag exactly at the center
      if (textRef.current) {
        textRef.current.style.left = `${x}px`;
        textRef.current.style.top = `${y}px`;
      }
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;

      // Traverse tree up to locate relevant interactive nodes
      const linkEl = target.closest('a');
      const btnEl = target.closest('button') || target.closest('.btn');
      const clickEl = target.closest('.clickable');
      const dragEl = target.closest('.drag-zone');
      const customTextEl = target.closest('[data-cursor-text]');

      let text = '';
      let isHover = false;

      if (customTextEl) {
        text = customTextEl.getAttribute('data-cursor-text');
        isHover = true;
      } else if (dragEl) {
        text = dragEl.getAttribute('data-cursor-text') || 'DRAG';
        isHover = true;
      } else if (linkEl) {
        text = 'EXPLORE';
        isHover = true;
      } else if (btnEl || clickEl) {
        const activeEl = btnEl || clickEl;
        const buttonText = activeEl.textContent.trim().toLowerCase();
        
        // Custom luxury editorial tags based on button contextual purpose
        if (buttonText.includes('enter the sanctuary') || buttonText.includes('enter')) {
          text = 'ENTER';
        } else if (buttonText.includes('begin your escape') || buttonText.includes('begin')) {
          text = 'ESCAPE';
        } else if (buttonText.includes('cycle next memory') || buttonText.includes('next')) {
          text = 'NEXT';
        } else if (activeEl.classList.contains('calendar-day')) {
          text = 'SELECT';
        } else if (activeEl.classList.contains('floating-audio-container') || activeEl.closest('.floating-audio-container')) {
          text = 'SOUND';
        } else if (buttonText.includes('request sanctuary') || buttonText.includes('reserve')) {
          text = 'RESERVE';
        } else {
          text = 'ESCAPE';
        }
        isHover = true;
      }

      setHovering(isHover);
      setCursorText(text);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      {/* Center cursor dot */}
      <div 
        ref={dotRef} 
        className={`custom-cursor ${hovering ? 'hovering' : ''}`} 
      />
      {/* Dynamic trailing ring */}
      <div 
        ref={followerRef} 
        className={`custom-cursor-follower ${hovering ? 'hovering' : ''} ${cursorText ? 'has-text' : ''}`} 
      />
      {/* Gliding editorial label */}
      <div 
        ref={textRef}
        className={`custom-cursor-text ${cursorText ? 'visible' : ''}`}
      >
        {cursorText}
      </div>
    </>
  );
}
