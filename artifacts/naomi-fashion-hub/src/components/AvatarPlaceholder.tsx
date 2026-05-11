import React from 'react';
import { useAvatarStore } from '../store/useAvatarStore';

export function AvatarPlaceholder() {
  const { skinTone } = useAvatarStore();

  return (
    <group position={[0, -1, 0]}>
      {/* Head */}
      <mesh position={[0, 2.5, 0]}>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial color={skinTone} roughness={0.4} />
      </mesh>

      {/* Neck */}
      <mesh position={[0, 2, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.3, 16]} />
        <meshStandardMaterial color={skinTone} roughness={0.4} />
      </mesh>

      {/* Torso */}
      <mesh position={[0, 1.1, 0]}>
        <capsuleGeometry args={[0.5, 1.2, 4, 16]} />
        <meshStandardMaterial color={skinTone} roughness={0.4} />
      </mesh>

      {/* Left Arm */}
      <mesh position={[-0.7, 1.2, 0]} rotation={[0, 0, 0.2]}>
        <capsuleGeometry args={[0.15, 1, 4, 16]} />
        <meshStandardMaterial color={skinTone} roughness={0.4} />
      </mesh>

      {/* Right Arm */}
      <mesh position={[0.7, 1.2, 0]} rotation={[0, 0, -0.2]}>
        <capsuleGeometry args={[0.15, 1, 4, 16]} />
        <meshStandardMaterial color={skinTone} roughness={0.4} />
      </mesh>

      {/* Left Leg */}
      <mesh position={[-0.25, 0, 0]}>
        <capsuleGeometry args={[0.18, 1.2, 4, 16]} />
        <meshStandardMaterial color={skinTone} roughness={0.4} />
      </mesh>

      {/* Right Leg */}
      <mesh position={[0.25, 0, 0]}>
        <capsuleGeometry args={[0.18, 1.2, 4, 16]} />
        <meshStandardMaterial color={skinTone} roughness={0.4} />
      </mesh>
    </group>
  );
}