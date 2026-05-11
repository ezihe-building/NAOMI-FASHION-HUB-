import React, { useState, useEffect, Suspense, Component, ErrorInfo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import { AvatarPlaceholder } from './AvatarPlaceholder';
import { useAvatarStore } from '../store/useAvatarStore';

function ShimmerLoader() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[#0d0d0d]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-14 h-14 border-[3px] border-primary border-t-transparent rounded-full animate-spin" />
        <span className="text-[10px] text-white/40 tracking-[0.25em] uppercase font-medium">Loading Avatar Studio</span>
      </div>
    </div>
  );
}

function FashionAvatarSVG() {
  const { skinTone, selectedItems } = useAvatarStore();

  const outerwear = selectedItems['outerwear'];
  const top = selectedItems['tops'];
  const bottom = selectedItems['bottoms'] || selectedItems['dresses'];
  const shoes = selectedItems['shoes'];

  const topColor = outerwear?.color || top?.color || '#2a2a2a';
  const bottomColor = bottom?.color || '#1e3a5f';
  const shoeColor = shoes?.color || '#1c1917';
  const bodyColor = skinTone;

  // Darken helper
  const darken = (hex: string) => {
    const n = parseInt(hex.replace('#', ''), 16);
    const r = Math.max(0, ((n >> 16) & 0xff) - 30);
    const g = Math.max(0, ((n >> 8) & 0xff) - 30);
    const b = Math.max(0, (n & 0xff) - 30);
    return `rgb(${r},${g},${b})`;
  };

  return (
    <div className="absolute inset-x-0 top-0 flex items-end justify-center bg-[#0d0d0d] overflow-hidden select-none" style={{ height: '52vh', paddingBottom: '3%' }}>
      {/* Subtle radial glow */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{ background: `radial-gradient(ellipse 60% 60% at 50% 60%, ${topColor}44, transparent 70%)` }}
      />

      {/* Floor reflection */}
      <div className="absolute bottom-0 left-0 right-0 h-[8%] bg-gradient-to-t from-white/5 to-transparent pointer-events-none" />

      <svg
        viewBox="0 0 260 520"
        className="h-[90%] max-h-[430px] w-auto drop-shadow-2xl"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="headGrad" cx="45%" cy="40%" r="55%">
            <stop offset="0%" stopColor={bodyColor} stopOpacity="1" />
            <stop offset="100%" stopColor={darken(bodyColor)} stopOpacity="1" />
          </radialGradient>
          <radialGradient id="topGrad" cx="40%" cy="30%" r="65%">
            <stop offset="0%" stopColor={topColor} stopOpacity="1" />
            <stop offset="100%" stopColor={darken(topColor)} stopOpacity="1" />
          </radialGradient>
          <radialGradient id="bottomGrad" cx="40%" cy="30%" r="65%">
            <stop offset="0%" stopColor={bottomColor} stopOpacity="1" />
            <stop offset="100%" stopColor={darken(bottomColor)} stopOpacity="1" />
          </radialGradient>
          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodOpacity="0.4" />
          </filter>
        </defs>

        {/* ── SHOES ── */}
        {/* Left shoe */}
        <ellipse cx="95" cy="498" rx="30" ry="11" fill={darken(shoeColor)} />
        <path d="M68,488 Q70,475 85,472 L108,472 Q118,475 122,485 L122,492 Q118,500 108,502 L75,502 Q68,500 68,488 Z" fill={shoeColor} />
        <path d="M105,472 L122,472 L122,480 L108,478 Z" fill={darken(shoeColor)} opacity="0.6" />
        {/* Right shoe */}
        <ellipse cx="165" cy="498" rx="30" ry="11" fill={darken(shoeColor)} />
        <path d="M140,488 Q142,475 157,472 L180,472 Q190,475 194,485 L194,492 Q190,500 180,502 L147,502 Q140,500 140,488 Z" fill={shoeColor} />
        <path d="M177,472 L194,472 L194,480 L180,478 Z" fill={darken(shoeColor)} opacity="0.6" />

        {/* ── LEGS / BOTTOMS ── */}
        <path d="M100,330 L85,472 L112,472 L130,380 L148,472 L175,472 L160,330 Z" fill="url(#bottomGrad)" filter="url(#softShadow)" />
        {/* Leg seam */}
        <line x1="130" y1="335" x2="130" y2="380" stroke={darken(bottomColor)} strokeWidth="1.5" opacity="0.4" />
        {/* Pocket details */}
        <path d="M103,345 Q110,342 118,348 L118,370 Q110,374 103,370 Z" fill="none" stroke={darken(bottomColor)} strokeWidth="1" opacity="0.4" />

        {/* ── TORSO / TOP ── */}
        <path d="M72,200 L68,180 Q80,160 100,155 L115,165 Q130,170 145,165 L160,155 Q180,160 192,180 L188,200 L188,325 L100,325 Z" fill="url(#topGrad)" filter="url(#softShadow)" />
        {/* Collar */}
        <path d="M115,165 Q130,178 145,165 L148,175 Q130,185 112,175 Z" fill={darken(topColor)} opacity="0.5" />
        {/* Center seam */}
        <line x1="130" y1="180" x2="130" y2="320" stroke={darken(topColor)} strokeWidth="1" opacity="0.25" />
        {/* Chest pocket detail */}
        <rect x="108" y="205" width="22" height="18" rx="2" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1.2" />

        {/* ── ARMS ── */}
        {/* Left arm */}
        <path d="M72,200 L50,195 Q36,208 34,240 L38,290 Q40,305 52,308 L60,305 Q70,298 68,280 L65,240 L72,215 Z" fill="url(#topGrad)" />
        <ellipse cx="52" cy="308" rx="10" ry="6" fill={bodyColor} />
        {/* Right arm */}
        <path d="M188,200 L210,195 Q224,208 226,240 L222,290 Q220,305 208,308 L200,305 Q190,298 192,280 L195,240 L188,215 Z" fill="url(#topGrad)" />
        <ellipse cx="208" cy="308" rx="10" ry="6" fill={bodyColor} />

        {/* ── NECK ── */}
        <path d="M116,118 L116,158 Q130,163 144,158 L144,118 Q137,115 130,116 Q122,115 116,118 Z" fill="url(#headGrad)" />

        {/* ── HEAD ── */}
        <ellipse cx="130" cy="90" rx="52" ry="60" fill="url(#headGrad)" filter="url(#softShadow)" />
        {/* Ear left */}
        <ellipse cx="79" cy="92" rx="8" ry="11" fill={bodyColor} />
        <ellipse cx="80" cy="92" rx="4" ry="7" fill={darken(bodyColor)} opacity="0.4" />
        {/* Ear right */}
        <ellipse cx="181" cy="92" rx="8" ry="11" fill={bodyColor} />
        <ellipse cx="180" cy="92" rx="4" ry="7" fill={darken(bodyColor)} opacity="0.4" />

        {/* ── HAIR ── */}
        <path d="M82,65 Q82,25 130,22 Q178,25 178,65 L175,55 Q165,30 130,28 Q95,30 85,55 Z" fill="#1a0a00" />
        <path d="M82,65 Q78,72 78,80 L83,75 Q84,62 88,55 Q95,36 130,34 Q165,36 172,55 L176,62 L181,70 Q181,75 178,65 Q178,25 130,22 Q82,25 82,65 Z" fill="#2d1200" />
        {/* Hair fade on sides */}
        <path d="M82,65 Q79,78 80,90 Q78,80 80,68 Z" fill="#1a0a00" opacity="0.7" />
        <path d="M178,65 Q181,78 180,90 Q182,80 180,68 Z" fill="#1a0a00" opacity="0.7" />

        {/* ── FACE ── */}
        {/* Eyebrows */}
        <path d="M102,70 Q112,65 122,68" stroke="#2d1200" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M138,68 Q148,65 158,70" stroke="#2d1200" strokeWidth="3.5" fill="none" strokeLinecap="round" />

        {/* Eyes — whites */}
        <ellipse cx="113" cy="84" rx="11" ry="9" fill="white" />
        <ellipse cx="147" cy="84" rx="11" ry="9" fill="white" />
        {/* Irises */}
        <circle cx="115" cy="85" r="6.5" fill="#4a3000" />
        <circle cx="145" cy="85" r="6.5" fill="#4a3000" />
        {/* Pupils */}
        <circle cx="116" cy="85" r="3.5" fill="#0d0800" />
        <circle cx="144" cy="85" r="3.5" fill="#0d0800" />
        {/* Eye shine */}
        <circle cx="118" cy="83" r="1.8" fill="white" opacity="0.9" />
        <circle cx="146" cy="83" r="1.8" fill="white" opacity="0.9" />
        {/* Lashes */}
        <path d="M102,78 Q107,73 113,76" stroke="#1a0a00" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M113,76 Q119,73 124,78" stroke="#1a0a00" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M136,78 Q141,73 147,76" stroke="#1a0a00" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M147,76 Q153,73 158,78" stroke="#1a0a00" strokeWidth="1.5" fill="none" strokeLinecap="round" />

        {/* Nose */}
        <path d="M127,95 Q130,110 133,95" stroke={darken(bodyColor)} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6" />
        <path d="M122,108 Q130,114 138,108" stroke={darken(bodyColor)} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.5" />

        {/* Mouth */}
        <path d="M116,122 Q123,128 130,126 Q137,128 144,122" stroke="#8b4513" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M120,122 Q130,130 140,122" stroke="#e07060" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.5" />

        {/* Cheek blush */}
        <ellipse cx="100" cy="102" rx="10" ry="6" fill="#ff9999" opacity="0.2" />
        <ellipse cx="160" cy="102" rx="10" ry="6" fill="#ff9999" opacity="0.2" />

        {/* Chin shadow */}
        <ellipse cx="130" cy="142" rx="14" ry="5" fill={darken(bodyColor)} opacity="0.25" />
      </svg>

      {/* Drag hint */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2">
        <p className="text-[9px] text-white/25 tracking-[0.3em] uppercase font-medium">
          Rotate Avatar
        </p>
      </div>
    </div>
  );
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; onError: () => void },
  { hasError: boolean }
> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error: Error) {
    if (error.message.includes('WebGL') || error.message.includes('context') || error.message.includes('THREE')) {
      this.props.onError();
    }
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export function AvatarViewer() {
  const [isMounted, setIsMounted] = useState(false);
  const [webGLFailed, setWebGLFailed] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) setWebGLFailed(true);
  }, []);

  if (!isMounted) return <ShimmerLoader />;
  if (webGLFailed) return <FashionAvatarSVG />;

  return (
    <div className="absolute inset-0 w-full h-full bg-[#0d0d0d]">
      <WebGLErrorBoundary onError={() => setWebGLFailed(true)}>
        <Suspense fallback={<ShimmerLoader />}>
          <Canvas camera={{ position: [0, 1, 5], fov: 45 }}>
            <color attach="background" args={['#0d0d0d']} />
            <ambientLight intensity={0.6} />
            <spotLight position={[5, 5, 5]} intensity={1.2} castShadow />
            <spotLight position={[-5, 5, -5]} intensity={0.6} />
            <Environment preset="city" />
            <AvatarPlaceholder />
            <ContactShadows position={[0, -1, 0]} opacity={0.4} scale={5} blur={2} far={2} />
            <OrbitControls
              enablePan={false}
              enableZoom={false}
              minPolarAngle={Math.PI / 4}
              maxPolarAngle={Math.PI / 1.5}
            />
          </Canvas>
        </Suspense>
      </WebGLErrorBoundary>
    </div>
  );
}
