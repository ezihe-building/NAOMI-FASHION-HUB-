import React from 'react';

export function AvatarPlaceholder() {
  return (
    <group position={[0, -1, 0]}>
      <mesh position={[0, 2.5, 0]}>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial color="#d2b48c" roughness={0.4} />
      </mesh>
      <mesh position={[0, 2, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.3, 16]} />
        <meshStandardMaterial color="#d2b48c" roughness={0.4} />
      </mesh>
      <mesh position={[0, 1.1, 0]}>
        <capsuleGeometry args={[0.5, 1.2, 4, 16]} />
        <meshStandardMaterial color="#2a2a2a" roughness={0.6} />
      </mesh>
      <mesh position={[-0.7, 1.2, 0]} rotation={[0, 0, 0.2]}>
        <capsuleGeometry args={[0.15, 1, 4, 16]} />
        <meshStandardMaterial color="#2a2a2a" roughness={0.6} />
      </mesh>
      <mesh position={[0.7, 1.2, 0]} rotation={[0, 0, -0.2]}>
        <capsuleGeometry args={[0.15, 1, 4, 16]} />
        <meshStandardMaterial color="#2a2a2a" roughness={0.6} />
      </mesh>
      <mesh position={[-0.25, 0, 0]}>
        <capsuleGeometry args={[0.18, 1.2, 4, 16]} />
        <meshStandardMaterial color="#1e3a5f" roughness={0.6} />
      </mesh>
      <mesh position={[0.25, 0, 0]}>
        <capsuleGeometry args={[0.18, 1.2, 4, 16]} />
        <meshStandardMaterial color="#1e3a5f" roughness={0.6} />
      </mesh>
    </group>
  );
}
