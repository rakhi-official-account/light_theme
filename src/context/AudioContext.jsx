import React, { createContext, useContext, useState, useRef, useEffect } from 'react';

const AudioContext = createContext(null);

export function AudioProvider({ children }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.4);
  const audioRef = useRef(null);

  useEffect(() => {
    // Create audio element
    // Using a soft nature wind/forest birds mp3
    const audio = new Audio('https://www.soundjay.com/nature/sounds/forest-wind-1.mp3');
    audio.loop = true;
    audio.volume = volume;
    audioRef.current = audio;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const startAudio = () => {
    if (audioRef.current && !isPlaying) {
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
          // Slowly fade in volume for a luxurious transition
          let currentVol = 0;
          audioRef.current.volume = 0;
          const interval = setInterval(() => {
            currentVol += 0.05;
            if (currentVol >= 0.4) {
              audioRef.current.volume = 0.4;
              clearInterval(interval);
            } else {
              audioRef.current.volume = currentVol;
            }
          }, 150);
        })
        .catch(err => console.log("Audio autoplay blocked by browser: ", err));
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => console.log(err));
    }
  };

  return (
    <AudioContext.Provider value={{ isPlaying, toggleMute, startAudio, setVolume }}>
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
}
