import React, { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Import components
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import AiChatAgent from './components/AiChatAgent';
import Navbar from './components/Navbar';
import Chapter00_Hero from './components/Chapter00_Hero';
import Chapter01_LeaveCity from './components/Chapter01_LeaveCity';
import Chapter02_Arrival from './components/Chapter02_Arrival';
import Chapter03_Walkthrough from './components/Chapter03_Walkthrough';
import Chapter04_Villas from './components/Chapter04_Villas';
import Chapter05_DayTimeline from './components/Chapter05_DayTimeline';
import Chapter06_ExperienceNature from './components/Chapter06_ExperienceNature';
import Chapter07_Memories from './components/Chapter07_Memories';
import Chapter08_Destination from './components/Chapter08_Destination';
import Chapter09_Booking from './components/Chapter09_Booking';
import Chapter10_Final from './components/Chapter10_Final';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  // After chapters mount, give browser time to layout, then refresh ScrollTrigger
  useEffect(() => {
    if (isLoaded) {
      // Allow one full paint cycle + buffer
      const raf = requestAnimationFrame(() => {
        setTimeout(() => {
          ScrollTrigger.refresh(true);
        }, 500);
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [isLoaded]);

  const handleBeginEscape = useCallback(() => {
    const chapter1 = document.getElementById('chapter-01');
    if (chapter1) {
      chapter1.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-vh-100 position-relative">
      
      {/* Loading Screen Overlay */}
      <LoadingScreen onLoaded={() => setIsLoaded(true)} />

      {/* Custom Cursor - always mounted */}
      <CustomCursor />
      <AiChatAgent />

      {/* Chapters - mounted after loading completes */}
      {isLoaded && (
        <>
          <Navbar />
          <Chapter00_Hero onBegin={handleBeginEscape} />
          <Chapter01_LeaveCity />
          <Chapter02_Arrival />
          <Chapter03_Walkthrough />
          <Chapter04_Villas />
          <Chapter05_DayTimeline />
          <Chapter06_ExperienceNature />
          <Chapter07_Memories />
          <Chapter08_Destination />
          <Chapter09_Booking />
          <Chapter10_Final />
        </>
      )}
    </div>
  );
}
