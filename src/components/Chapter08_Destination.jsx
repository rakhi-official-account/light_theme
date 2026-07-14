import React, { useState } from 'react';
import { Compass, MapPin, Navigation } from 'lucide-react';

const DESTINATIONS = [
  {
    id: 'onsen',
    name: 'Giri Waterfalls',
    type: 'Nature & Waterfalls',
    distance: '4.2 km',
    coordinates: '13.0911° N, 80.2512° E',
    description: 'A secluded three-tiered cold water cascade hidden inside a basalt ravine. Ideal for early morning cold plunges and hiking trail escapes.',
    bestTime: '07:00 — 10:00',
    mapX: 200,
    mapY: 150
  },
  {
    id: 'coffee',
    name: 'Old Oak Coffee Estate',
    type: 'Estate Experience',
    distance: '6.8 km',
    coordinates: '13.0612° N, 80.2915° E',
    description: 'A biodynamic, shade-grown Arabica estate dating back to 1892. Tour the roasting house and taste slow-dripped espresso directly under mature shade canopy.',
    bestTime: '09:00 — 14:00',
    mapX: 580,
    mapY: 180
  },
  {
    id: 'temple',
    name: 'Shiva Ridge Temple',
    type: 'Sacred Sanctuary',
    distance: '11.5 km',
    coordinates: '13.1145° N, 80.3012° E',
    description: 'An ancient stone shrine perched on a sharp precipice. The wind here carries temple bells and panoramic views of the clouds rolling over the valley below.',
    bestTime: 'Sunrise & Sunset',
    mapX: 520,
    mapY: 340
  },
  {
    id: 'trail',
    name: 'Mist Peak Trailhead',
    type: 'Alpine Adventure',
    distance: '5.1 km',
    coordinates: '13.0712° N, 80.2312° E',
    description: 'A challenging ridge-line climb ascending to 1,900 meters. Climbers look down into raw, untamed valleys and thick clouds.',
    bestTime: '05:30 — 08:30',
    mapX: 180,
    mapY: 360
  },
  {
    id: 'dining',
    name: 'The Sage Table',
    type: 'Fine Organic Dining',
    distance: '8.4 km',
    coordinates: '13.0987° N, 80.2842° E',
    description: 'A collaborative garden kitchen built inside a glass greenhouse. Focuses on fire-baked clay pots, slow reductions, and biodynamic fermentation.',
    bestTime: '18:30 — 22:00',
    mapX: 380,
    mapY: 100
  }
];

export default function Chapter08_Destination() {
  const [selectedDest, setSelectedDest] = useState(DESTINATIONS[0]);

  // Center representing Aethelgard coordinates
  const centerX = 380;
  const centerY = 240;

  return (
    <div 
      id="chapter-08" 
      className="chapter-container d-flex flex-column align-items-center justify-content-center py-5 px-4"
      style={{ backgroundColor: '#0C0F12', minHeight: '110vh' }}
    >
      <div className="container">
        
        {/* Header Title */}
        <div className="text-center mb-5">
          <span className="chapter-number">Chapter 08 / Geographic Exploration</span>
          <h2 className="display-4 text-uppercase mb-3" style={{ fontWeight: 300, letterSpacing: '0.15em' }}>
            The Destination
          </h2>
          <p className="chapter-desc mx-auto" style={{ maxWidth: '600px' }}>
            Aethelgard sits as the calm center of a ancient landscape. Discover nearby sacred landmarks, estates, and forest paths.
          </p>
        </div>

        <div className="row g-5 align-items-center">
          
          {/* Left Side: SVG Map representation */}
          <div className="col-lg-7 order-2 order-lg-1">
            <div className="position-relative">
              
              {/* Vector SVG Map Container */}
              <svg 
                viewBox="0 0 760 480" 
                className="destination-map-svg w-100"
              >
                {/* Background topographic lines grid */}
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.015)" strokeWidth="1"/>
                </pattern>
                <rect width="100%" height="100%" fill="url(#grid)" />

                {/* Concentric topographic visual rings */}
                <circle cx={centerX} cy={centerY} r="180" fill="none" stroke="rgba(184,138,68,0.04)" strokeWidth="1" strokeDasharray="5,5" />
                <circle cx={centerX} cy={centerY} r="100" fill="none" stroke="rgba(184,138,68,0.06)" strokeWidth="1" strokeDasharray="3,3" />

                {/* Compass visual accent */}
                <g transform="translate(70, 70)" opacity="0.15">
                  <circle cx="0" cy="0" r="30" fill="none" stroke="var(--text-color)" strokeWidth="1"/>
                  <line x1="-35" y1="0" x2="35" y2="0" stroke="var(--text-color)" strokeWidth="0.5"/>
                  <line x1="0" y1="-35" x2="0" y2="35" stroke="var(--text-color)" strokeWidth="0.5"/>
                  <text x="0" y="-38" textAnchor="middle" fill="var(--text-color)" fontSize="8" letterSpacing="1">N</text>
                </g>

                {/* Animated Route Lines */}
                {DESTINATIONS.map((dest) => (
                  <path
                    key={`route-${dest.id}`}
                    d={`M ${centerX} ${centerY} Q ${(centerX + dest.mapX) / 2 + 30} ${(centerY + dest.mapY) / 2 - 30} ${dest.mapX} ${dest.mapY}`}
                    className={`map-path ${selectedDest.id === dest.id ? 'active' : ''}`}
                  />
                ))}

                {/* Aethelgard Center Node */}
                <g transform={`translate(${centerX}, ${centerY})`}>
                  <circle cx="0" cy="0" r="16" className="map-node-center" style={{ cursor: 'pointer' }} />
                  <circle cx="0" cy="0" r="5" fill="var(--bg-color)" />
                  <text x="0" y="-24" textAnchor="middle" fill="var(--text-color)" fontSize="10" fontWeight="500" letterSpacing="2">AETHELGARD</text>
                </g>

                {/* Landmark Node markers */}
                {DESTINATIONS.map((dest) => (
                  <g 
                    key={dest.id} 
                    transform={`translate(${dest.mapX}, ${dest.mapY})`}
                    className="clickable"
                    onClick={() => setSelectedDest(dest)}
                  >
                    <circle 
                      cx="0" 
                      cy="0" 
                      r={selectedDest.id === dest.id ? 10 : 7} 
                      className="map-node" 
                    />
                    <text 
                      x="16" 
                      y="4" 
                      fill={selectedDest.id === dest.id ? 'var(--accent-color)' : 'var(--text-secondary)'} 
                      fontSize="9" 
                      fontWeight={selectedDest.id === dest.id ? '600' : '400'}
                      letterSpacing="1"
                    >
                      {dest.name}
                    </text>
                  </g>
                ))}
              </svg>

            </div>
          </div>

          {/* Right Side: Destination detail card */}
          <div className="col-lg-5 order-1 order-lg-2 text-start">
            <div className="glass-panel p-4 p-md-5" style={{ minHeight: '380px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <span className="font-body text-uppercase mb-2 d-block" style={{ fontSize: '0.7rem', letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                  {selectedDest.type}
                </span>
                
                <h3 className="display-6 text-uppercase mb-4" style={{ fontWeight: 300, letterSpacing: '0.1em' }}>
                  {selectedDest.name}
                </h3>

                <p style={{ fontSize: '0.95rem', lineHeight: '1.8', color: 'var(--text-secondary)' }} className="mb-4">
                  {selectedDest.description}
                </p>

                {/* Meta details list */}
                <div className="d-flex flex-column gap-3 mb-4">
                  <div className="d-flex align-items-center gap-3">
                    <Navigation size={14} className="text-muted" />
                    <span style={{ fontSize: '0.8rem', letterSpacing: '0.05em' }}>
                      <strong>Distance:</strong> {selectedDest.distance} from sanctuary
                    </span>
                  </div>
                  <div className="d-flex align-items-center gap-3">
                    <Compass size={14} className="text-muted" />
                    <span style={{ fontSize: '0.8rem', letterSpacing: '0.05em' }}>
                      <strong>Coordinates:</strong> {selectedDest.coordinates}
                    </span>
                  </div>
                  <div className="d-flex align-items-center gap-3">
                    <MapPin size={14} className="text-muted" />
                    <span style={{ fontSize: '0.8rem', letterSpacing: '0.05em' }}>
                      <strong>Best Experience Time:</strong> {selectedDest.bestTime}
                    </span>
                  </div>
                </div>
              </div>

              {/* Landmark Selection List for clicking */}
              <div className="border-top pt-4" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                <span className="d-block text-muted text-uppercase mb-3" style={{ fontSize: '0.65rem', letterSpacing: '0.15em' }}>
                  Select Landmark Coordinates
                </span>
                <div className="d-flex flex-wrap gap-2">
                  {DESTINATIONS.map((d) => (
                    <button
                      key={d.id}
                      onClick={() => setSelectedDest(d)}
                      className="clickable"
                      style={{
                        background: selectedDest.id === d.id ? 'var(--accent-color)' : 'transparent',
                        color: selectedDest.id === d.id ? 'var(--bg-color)' : 'var(--text-color)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        padding: '6px 12px',
                        fontSize: '0.7rem',
                        letterSpacing: '0.1em',
                        transition: 'var(--transition-fast)',
                        textTransform: 'uppercase'
                      }}
                    >
                      {d.name}
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
