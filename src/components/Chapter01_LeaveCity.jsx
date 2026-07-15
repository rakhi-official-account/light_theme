import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

// Fixed dust particle positions — stable across renders
const DUST = [
  { id: 0,  left: '13%', bottom: '37%', size: 1.5, delay: '0s',    dur: '7s'  },
  { id: 1,  left: '23%', bottom: '44%', size: 1.0, delay: '1.4s',  dur: '9s'  },
  { id: 2,  left: '36%', bottom: '34%', size: 2.0, delay: '0.7s',  dur: '6.5s'},
  { id: 3,  left: '49%', bottom: '40%', size: 1.0, delay: '2.2s',  dur: '8s'  },
  { id: 4,  left: '58%', bottom: '36%', size: 1.5, delay: '3.6s',  dur: '7.5s'},
  { id: 5,  left: '70%', bottom: '42%', size: 1.0, delay: '0.3s',  dur: '9.5s'},
  { id: 6,  left: '82%', bottom: '38%', size: 2.0, delay: '4.2s',  dur: '6.5s'},
  { id: 7,  left: '19%', bottom: '30%', size: 1.0, delay: '1.9s',  dur: '8.5s'},
  { id: 8,  left: '44%', bottom: '28%', size: 1.5, delay: '5.1s',  dur: '7s'  },
  { id: 9,  left: '62%', bottom: '32%', size: 1.0, delay: '2.9s',  dur: '9s'  },
  { id: 10, left: '32%', bottom: '46%', size: 1.0, delay: '6.3s',  dur: '7s'  },
  { id: 11, left: '76%', bottom: '33%', size: 2.0, delay: '0.9s',  dur: '8s'  },
];

export default function Chapter01_LeaveCity() {
  const containerRef = useRef(null);
  const textRef      = useRef(null);
  const skyRef       = useRef(null);
  const mtnsRef      = useRef(null);
  const fogRef       = useRef(null);

  useGSAP(() => {
    // Text reveal on scroll-in
    gsap.fromTo(textRef.current,
      { opacity: 0, y: 28 },
      {
        opacity: 1, y: 0,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          end: 'top 25%',
          scrub: true,
        }
      }
    );

    // Sky moves slowest (subtle parallax)
    gsap.to(skyRef.current, {
      yPercent: -4,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      }
    });

    // Mountains move slightly faster
    gsap.to(mtnsRef.current, {
      yPercent: -8,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      }
    });

    // Fog drifts upward during scroll
    gsap.to(fogRef.current, {
      yPercent: -14,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      }
    });

    // Whole section fades out as user scrolls past
    gsap.to(containerRef.current, {
      opacity: 0,
      scrollTrigger: {
        trigger: containerRef.current,
        start: '68% center',
        end: 'bottom top',
        scrub: true,
      }
    });
  }, { scope: containerRef });

  return (
    <div
      id="chapter-01"
      ref={containerRef}
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--bg-color)',
        overflow: 'hidden',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
      }}
    >

      {/* ═══════════════════════════════════════════
          SKY — warm morning atmosphere
      ═══════════════════════════════════════════ */}
      <div ref={skyRef} style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        {/* Morning sky gradient */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(180deg, #d8cebb 0%, #e4d9c8 12%, #ece3d3 28%, #f0e9db 45%, #f5f0e6 62%, #f8f4ec 78%, #FCFBF8 100%)',
        }} />

        {/* Warm sun halo at horizon */}
        <div style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '700px',
          height: '350px',
          background: 'radial-gradient(ellipse, rgba(245,210,100,0.14) 0%, rgba(245,210,100,0.06) 40%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        {/* Subtle light rays */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '900px',
          height: '55%',
          background: 'conic-gradient(from 155deg at 50% 0%, transparent 0deg, rgba(255,218,100,0.03) 6deg, transparent 14deg, rgba(255,218,100,0.025) 19deg, transparent 28deg, rgba(255,218,100,0.02) 33deg, transparent 44deg)',
          pointerEvents: 'none',
          zIndex: 1,
        }} />
      </div>

      {/* ═══════════════════════════════════════════
          MOUNTAINS + TREELINE silhouettes
      ═══════════════════════════════════════════ */}
      <div ref={mtnsRef} style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none' }}>
        {/* Far mountain range */}
        <svg
          viewBox="0 0 1440 300"
          preserveAspectRatio="xMidYMax meet"
          style={{ position: 'absolute', bottom: '37%', left: 0, width: '100%', opacity: 0.085 }}
        >
          <path
            d="M0,270 L70,150 L150,210 L240,80 L340,165 L440,55 L530,145 L620,35 L710,125 L800,25 L890,115 L970,65 L1060,155 L1150,95 L1240,165 L1340,110 L1440,145 L1440,300 L0,300 Z"
            fill="#4a3f2e"
          />
        </svg>

        {/* Mid forest treeline */}
        <svg
          viewBox="0 0 1440 200"
          preserveAspectRatio="xMidYMax meet"
          style={{ position: 'absolute', bottom: '34%', left: 0, width: '100%', opacity: 0.07 }}
        >
          <path
            d="M0,175 L25,115 L50,150 L75,95 L100,135 L125,80 L150,120 L175,65 L200,105 L225,52 L250,90 L275,46 L300,83 L325,40 L350,76 L375,34 L400,70 L425,28 L450,62 L475,20 L500,55 L525,15 L550,50 L575,12 L600,46 L625,9 L650,43 L675,7 L700,40 L725,5 L750,39 L775,5 L800,38 L825,4 L850,38 L875,5 L900,38 L925,6 L950,40 L975,8 L1000,42 L1025,12 L1050,45 L1075,16 L1100,50 L1125,22 L1150,56 L1175,28 L1200,64 L1225,36 L1250,72 L1275,44 L1300,80 L1325,52 L1360,90 L1400,65 L1440,95 L1440,200 L0,200 Z"
            fill="#2a3a1e"
          />
        </svg>

        {/* Nearer roadside foliage hints */}
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="xMidYMax meet"
          style={{ position: 'absolute', bottom: '32%', left: 0, width: '100%', opacity: 0.05 }}
        >
          <path
            d="M0,100 L20,60 L40,85 L65,45 L90,75 L115,38 L140,68 L165,32 L190,62 L215,28 L240,58 L260,25 L280,55 L300,22 L320,52 L340,20 L370,50 L390,18 L410,48 L1030,15 L1060,48 L1080,18 L1100,50 L1120,22 L1150,52 L1175,25 L1200,58 L1225,28 L1250,62 L1275,32 L1300,68 L1325,38 L1350,75 L1375,45 L1405,85 L1425,60 L1440,100 L1440,120 L0,120 Z"
            fill="#1e2e14"
          />
        </svg>
      </div>

      {/* ═══════════════════════════════════════════
          FOG — drifting atmosphere
      ═══════════════════════════════════════════ */}
      <div ref={fogRef} style={{ position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none' }}>
        {/* Fog bank 1 */}
        <div style={{
          position: 'absolute',
          bottom: '32%',
          left: '-8%',
          width: '116%',
          height: '130px',
          background: 'radial-gradient(ellipse 55% 100% at 50% 65%, rgba(252,251,248,0.72) 0%, transparent 80%)',
          animation: 'fogDrift1 16s ease-in-out infinite alternate',
        }} />
        {/* Fog bank 2 */}
        <div style={{
          position: 'absolute',
          bottom: '30%',
          left: '-18%',
          width: '136%',
          height: '100px',
          background: 'radial-gradient(ellipse 65% 100% at 40% 70%, rgba(248,245,238,0.52) 0%, transparent 78%)',
          animation: 'fogDrift2 22s ease-in-out infinite alternate',
        }} />
        {/* Fog wisps near horizon */}
        <div style={{
          position: 'absolute',
          bottom: '34%',
          left: '20%',
          width: '60%',
          height: '70px',
          background: 'radial-gradient(ellipse 70% 100% at 50% 50%, rgba(252,251,248,0.45) 0%, transparent 75%)',
          animation: 'fogDrift3 28s ease-in-out infinite alternate',
        }} />
      </div>

      {/* ═══════════════════════════════════════════
          ROAD — SVG vanishing-point perspective
      ═══════════════════════════════════════════ */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '100%',
        height: '70%',
        zIndex: 3,
        pointerEvents: 'none',
      }}>
        <svg
          viewBox="0 0 1440 620"
          preserveAspectRatio="xMidYMax meet"
          style={{ width: '100%', height: '100%', display: 'block' }}
        >
          <defs>

            {/* Dark asphalt surface */}
            <linearGradient id="c01Road" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="#181b1e" stopOpacity="0.35" />
              <stop offset="25%"  stopColor="#191c1f" stopOpacity="0.82" />
              <stop offset="65%"  stopColor="#131618" stopOpacity="0.97" />
              <stop offset="100%" stopColor="#0c0e10" stopOpacity="1"    />
            </linearGradient>

            {/* Atmospheric top fade — road dissolves into mist */}
            <linearGradient id="c01TopFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="#ede4d5" stopOpacity="1"  />
              <stop offset="50%"  stopColor="#ede4d5" stopOpacity="0"  />
            </linearGradient>

            {/* Bottom fade — blends into page */}
            <linearGradient id="c01BotFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="55%"  stopColor="#FCFBF8" stopOpacity="0" />
              <stop offset="100%" stopColor="#FCFBF8" stopOpacity="1" />
            </linearGradient>

            {/* Left shoulder */}
            <linearGradient id="c01ShldrL" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%"   stopColor="#c0ae94" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#c0ae94" stopOpacity="0"    />
            </linearGradient>

            {/* Right shoulder */}
            <linearGradient id="c01ShldrR" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%"   stopColor="#c0ae94" stopOpacity="0"    />
              <stop offset="100%" stopColor="#c0ae94" stopOpacity="0.22" />
            </linearGradient>

            {/* Left edge gold highlight */}
            <linearGradient id="c01EdgeL" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="#C79A3B" stopOpacity="0"    />
              <stop offset="35%"  stopColor="#C79A3B" stopOpacity="0.4"  />
              <stop offset="100%" stopColor="#C79A3B" stopOpacity="0.7"  />
            </linearGradient>

            {/* Right edge gold highlight */}
            <linearGradient id="c01EdgeR" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="#C79A3B" stopOpacity="0"    />
              <stop offset="35%"  stopColor="#C79A3B" stopOpacity="0.4"  />
              <stop offset="100%" stopColor="#C79A3B" stopOpacity="0.7"  />
            </linearGradient>

            {/* Horizon warm glow */}
            <radialGradient id="c01HoriGlow" cx="50%" cy="0%" r="50%">
              <stop offset="0%"   stopColor="#f5d878" stopOpacity="0.22" />
              <stop offset="100%" stopColor="transparent"                 />
            </radialGradient>

            {/* Center dashed line — fades at the horizon */}
            <linearGradient id="c01DashGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="#C79A3B" stopOpacity="0"    />
              <stop offset="28%"  stopColor="#C79A3B" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#C79A3B" stopOpacity="1"    />
            </linearGradient>

            {/* Animated center dash pattern */}
            <pattern id="c01DashPat" x="0" y="0" width="12" height="86" patternUnits="userSpaceOnUse">
              <rect x="1" y="0" width="10" height="52" rx="4" fill="#C79A3B" />
              <animateTransform
                attributeName="patternTransform"
                type="translate"
                from="0,0"
                to="0,86"
                dur="1.6s"
                repeatCount="indefinite"
              />
            </pattern>

            {/* Clip path — road trapezoid */}
            <clipPath id="c01RoadClip">
              <polygon points="610,185 830,185 1440,620 0,620" />
            </clipPath>

            {/* Subtle noise for asphalt grain */}
            <filter id="c01Grain" x="-5%" y="-5%" width="110%" height="110%">
              <feTurbulence type="fractalNoise" baseFrequency="0.72 0.72" numOctaves="4" seed="5" result="noise"/>
              <feColorMatrix type="saturate" values="0" in="noise" result="mono"/>
              <feComponentTransfer in="mono" result="faint">
                <feFuncA type="linear" slope="0.05"/>
              </feComponentTransfer>
              <feBlend in="SourceGraphic" in2="faint" mode="overlay"/>
            </filter>

          </defs>

          {/* Horizon warm glow ellipse */}
          <ellipse cx="720" cy="185" rx="480" ry="130" fill="url(#c01HoriGlow)" />

          {/* Left earthen shoulder strip */}
          <polygon points="0,620 610,185 590,185 0,630" fill="url(#c01ShldrL)" />

          {/* Right earthen shoulder strip */}
          <polygon points="830,185 850,185 1440,630 1440,620" fill="url(#c01ShldrR)" />

          {/* Main asphalt surface */}
          <polygon
            points="610,185 830,185 1440,620 0,620"
            fill="url(#c01Road)"
          />

          {/* Asphalt grain texture overlay */}
          <polygon
            points="610,185 830,185 1440,620 0,620"
            fill="rgba(180,170,158,1)"
            filter="url(#c01Grain)"
            opacity="1"
          />

          {/* Left road edge — gold highlight line */}
          <line x1="610" y1="185" x2="0"    y2="620" stroke="url(#c01EdgeL)" strokeWidth="4" strokeLinecap="round" />

          {/* Right road edge — gold highlight line */}
          <line x1="830" y1="185" x2="1440" y2="620" stroke="url(#c01EdgeR)" strokeWidth="4" strokeLinecap="round" />

          {/* Inner shoulder seam — left (very subtle) */}
          <line x1="615" y1="185" x2="16"   y2="620" stroke="rgba(195,178,148,0.12)" strokeWidth="1.5" />

          {/* Inner shoulder seam — right (very subtle) */}
          <line x1="825" y1="185" x2="1424" y2="620" stroke="rgba(195,178,148,0.12)" strokeWidth="1.5" />

          {/* Animated center divider dashes */}
          <rect
            x="714" y="185" width="12" height="435"
            fill="url(#c01DashPat)"
            clipPath="url(#c01RoadClip)"
            style={{ animation: 'centerShimmer 3s ease-in-out infinite' }}
          />

          {/* Center dashes fade at horizon — atmosphere mask */}
          <rect
            x="710" y="185" width="20" height="435"
            fill="url(#c01DashGrad)"
            clipPath="url(#c01RoadClip)"
            style={{ mixBlendMode: 'multiply', opacity: 0.4 }}
          />

          {/* Atmospheric top fade — road mists into the sky */}
          <polygon
            points="610,185 830,185 1440,620 0,620"
            fill="url(#c01TopFade)"
          />

          {/* Bottom fade — road dissolves into the page */}
          <polygon
            points="610,185 830,185 1440,620 0,620"
            fill="url(#c01BotFade)"
          />

        </svg>
      </div>

      {/* ═══════════════════════════════════════════
          DUST PARTICLES — ambient floating motes
      ═══════════════════════════════════════════ */}
      {DUST.map(p => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            left: p.left,
            bottom: p.bottom,
            width: `${p.size}px`,
            height: `${p.size}px`,
            borderRadius: '50%',
            backgroundColor: 'rgba(200, 178, 138, 0.65)',
            animation: `dustFloat ${p.dur} ${p.delay} ease-in-out infinite`,
            zIndex: 4,
            pointerEvents: 'none',
          }}
        />
      ))}

      {/* ═══════════════════════════════════════════
          TEXT CONTENT — positioned above the road
      ═══════════════════════════════════════════ */}
      <div
        ref={textRef}
        className="container text-center position-relative"
        style={{
          zIndex: 10,
          paddingTop: '13vh',
          paddingBottom: '40vh',
        }}
      >
        <span className="chapter-number d-block mb-4">Chapter 01</span>

        <h2
          className="chapter-title-xl"
          style={{
            fontWeight: 200,
            lineHeight: 1.1,
            letterSpacing: '0.03em',
            marginBottom: '1rem',
          }}
        >
          Leave the City
          <span
            className="d-block"
            style={{
              fontStyle: 'italic',
              fontFamily: 'var(--font-display)',
              fontSize: '0.65em',
              color: 'var(--text-secondary)',
              letterSpacing: '0.07em',
              marginTop: '0.2em',
            }}
          >
            Behind.
          </span>
        </h2>

        <p
          className="chapter-desc mx-auto mt-4"
          style={{ maxWidth: '500px', lineHeight: 1.85 }}
        >
          Feel the weight of the pavement lift. The air grows cool, clean, and quiet as
          the industrial horizon gives way to pristine forests.
        </p>
      </div>

    </div>
  );
}
