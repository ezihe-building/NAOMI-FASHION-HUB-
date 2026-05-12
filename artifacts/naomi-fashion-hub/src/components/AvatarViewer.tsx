// AvatarViewer is kept only for the 3D canvas path (WebGL).
// The primary display is now ClothingDisplay (CSS-based item preview).
import React, { Suspense, Component } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import { AvatarPlaceholder } from './AvatarPlaceholder';

function Loader() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[#0d0d0d]">
      <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

class ErrorBoundary extends Component<
  { children: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

export function AvatarViewer() {
  return (
    <div className="absolute inset-0 w-full h-full bg-[#0d0d0d]">
      <ErrorBoundary>
        <Suspense fallback={<Loader />}>
          <Canvas camera={{ position: [0, 1, 5], fov: 45 }}>
            <color attach="background" args={['#0d0d0d']} />
            <ambientLight intensity={0.6} />
            <spotLight position={[5, 5, 5]} intensity={1.2} castShadow />
            <Environment preset="city" />
            <AvatarPlaceholder />
            <ContactShadows position={[0, -1, 0]} opacity={0.4} scale={5} blur={2} far={2} />
            <OrbitControls enablePan={false} enableZoom={false} />
          </Canvas>
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}
