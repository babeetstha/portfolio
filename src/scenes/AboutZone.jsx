import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, RoundedBox, Float } from '@react-three/drei'

function HologramPanel({ position, children }) {
  return (
    <group position={position}>
      <RoundedBox args={[8, 5, 0.1]} radius={0.1}>
        <meshStandardMaterial
          color="#001a2e"
          emissive="#0ea5e9"
          emissiveIntensity={0.1}
          transparent
          opacity={0.85}
        />
      </RoundedBox>
      {children}
    </group>
  )
}

function RotatingAvatar() {
  const meshRef = useRef()
  useFrame((_, delta) => {
    if (meshRef.current) meshRef.current.rotation.y += delta * 0.5
  })
  return (
    <group ref={meshRef}>
      <mesh position={[0, 0, 0]}>
        <capsuleGeometry args={[0.8, 1.5, 8, 16]} />
        <meshStandardMaterial color="#0ea5e9" emissive="#0ea5e9" emissiveIntensity={0.3} wireframe />
      </mesh>
      <mesh position={[0, 1.8, 0]}>
        <sphereGeometry args={[0.6, 16, 16]} />
        <meshStandardMaterial color="#7c3aed" emissive="#7c3aed" emissiveIntensity={0.3} wireframe />
      </mesh>
    </group>
  )
}

export default function AboutZone() {
  const groupRef = useRef()

  return (
    <group ref={groupRef} position={[0, 0, -30]}>
      <pointLight position={[0, 5, 0]} color="#0ea5e9" intensity={2} distance={20} />

      <Float speed={2} floatIntensity={0.5}>
        <Text
          position={[0, 10, 0]}
          fontSize={1.2}
          color="#0ea5e9"
          anchorX="center"
          anchorY="middle"
        >
          ◆ ABOUT ZONE ◆
        </Text>
      </Float>

      <Float speed={1} floatIntensity={0.3}>
        <group position={[-5, 2.5, 0]}>
          <RotatingAvatar />
        </group>
      </Float>

      <Float speed={1.5} floatIntensity={0.2}>
        <HologramPanel position={[2, 3, 0]}>
          <Text position={[0, 1.5, 0.1]} fontSize={0.4} color="#00d4ff" anchorX="center">
            BABIT SHRESTHA
          </Text>
          <Text position={[0, 0.9, 0.1]} fontSize={0.22} color="#a855f7" anchorX="center">
            Software Engineer
          </Text>
          <Text position={[0, 0.3, 0.1]} fontSize={0.18} color="#94a3b8" anchorX="center">
            SQL · ETL · Backend Development
          </Text>
          <Text position={[0, -0.2, 0.1]} fontSize={0.16} color="#94a3b8" anchorX="center">
            Kathmandu, Nepal
          </Text>
          <Text position={[0, -0.8, 0.1]} fontSize={0.14} color="#64748b" anchorX="center" maxWidth={7}>
            Passionate backend engineer with expertise in database management, ETL pipelines, and scalable backend systems.
          </Text>
        </HologramPanel>
      </Float>

      {[[-6, 0, -4], [6, 0, -4], [-6, 0, 4], [6, 0, 4]].map((pos, i) => (
        <mesh key={i} position={pos}>
          <cylinderGeometry args={[0.1, 0.1, 8, 8]} />
          <meshStandardMaterial color="#0ea5e9" emissive="#0ea5e9" emissiveIntensity={0.5} />
        </mesh>
      ))}
    </group>
  )
}
