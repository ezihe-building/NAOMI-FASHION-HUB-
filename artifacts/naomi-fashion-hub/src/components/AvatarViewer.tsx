import React, { useState, useEffect, Suspense, Component, ErrorInfo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import { AvatarPlaceholder } from './AvatarPlaceholder';
import { useAvatarStore } from '../store/useAvatarStore';

function ShimmerLoader() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[#111111]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <span className="text-xs text-muted-foreground tracking-widest uppercase">Loading Avatar Studio...</span>
      </div>
    </div>
  );
}

function CSSAvatarFallback() {
  const { skinTone } = useAvatarStore();
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[#111111]">
      <div className="relative flex flex-col items-center select-none" style={{ height: 320 }}>
        <div
          className="rounded-full shadow-lg"
          style={{ width: 80, height: 80, background: skinTone, boxShadow: `0 0 40px ${skinTone}44` }}
        />
        <div
          className="rounded-sm mt-[-4px]"
          style={{ width: 28, height: 18, background: skinTone }}
        />
        <div
          className="rounded-2xl mt-[-2px]"
          style={{ width: 90, height: 110, background: `linear-gradient(180deg, #222 0%, #1a1a1a 100%)`, boxShadow: '0 0 30px rgba(0,255,255,0.08)' }}
        />
        <div className="flex gap-2 mt-[-100px] mb-[-10px] relative">
          <div
            className="rounded-full"
            style={{ width: 22, height: 80, background: skinTone, borderRadius: 12, marginRight: 52 }}
          />
          <div
            className="rounded-full"
            style={{ width: 22, height: 80, background: skinTone, borderRadius: 12, marginLeft: 52 }}
          />
        </div>
        <div className="flex gap-3 mt-[16px]">
          <div
            className="rounded-2xl"
            style={{ width: 36, height: 100, background: `linear-gradient(180deg, #333 0%, #222 100%)`, borderRadius: 14 }}
          />
          <div
            className="rounded-2xl"
            style={{ width: 36, height: 100, background: `linear-gradient(180deg, #333 0%, #222 100%)`, borderRadius: 14 }}
          />
        </div>
        <div className="absolute bottom-[-12px] text-xs text-muted-foreground tracking-widest uppercase opacity-60">
          Drag to Rotate
        </div>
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

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, _info: ErrorInfo) {
    if (
      error.message.includes('WebGL') ||
      error.message.includes('context') ||
      error.message.includes('THREE')
    ) {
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
  if (webGLFailed) return <CSSAvatarFallback />;

  return (
    <div className="absolute inset-0 w-full h-full bg-[#111111]">
      <WebGLErrorBoundary onError={() => setWebGLFailed(true)}>
        <Suspense fallback={<ShimmerLoader />}>
          <Canvas camera={{ position: [0, 1, 5], fov: 45 }}>
            <ambientLight intensity={0.5} />
            <spotLight position={[5, 5, 5]} intensity={1} castShadow />
            <spotLight position={[-5, 5, -5]} intensity={0.5} />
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
      {webGLFailed && <CSSAvatarFallback />}
    </div>
  );
}
