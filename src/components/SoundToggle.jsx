import React from 'react';
import { useAudio } from '../context/AudioContext';

export default function SoundToggle() {
  const { isPlaying, toggleMute } = useAudio();

  return (
    <div 
      className="floating-audio-container clickable" 
      onClick={toggleMute}
      title={isPlaying ? "Mute Forest Sounds" : "Unmute Forest Sounds"}
    >
      <span className="font-body" style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
        {isPlaying ? "Sanctuary Sound" : "Sound Muted"}
      </span>
      <div className={`sound-wave ${!isPlaying ? 'muted' : ''}`}>
        <div className="sound-bar" />
        <div className="sound-bar" />
        <div className="sound-bar" />
        <div className="sound-bar" />
        <div className="sound-bar" />
      </div>
    </div>
  );
}
