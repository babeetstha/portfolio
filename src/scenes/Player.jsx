import { useRef, forwardRef } from 'react'
import { useFrame } from '@react-three/fiber'

const Player = forwardRef(function Player(props, ref) {
  const bodyRef = useRef()

  useFrame(() => {
    if (bodyRef.current) {
      bodyRef.current.position.y = Math.sin(Date.now() * 0.003) * 0.05
    }
  })

  return (
    <group ref={ref} position={[0, 0, 0]}>
      <group ref={bodyRef}>
        <mesh position={[0, 1.2, 0]}>
          <capsuleGeometry args={[0.35, 0.8, 8, 16]} />
          <meshStandardMaterial color="#0ea5e9" emissive="#0ea5e9" emissiveIntensity={0.2} />
        </mesh>
        <mesh position={[0, 2.1, 0]}>
          <sphereGeometry args={[0.3, 16, 16]} />
          <meshStandardMaterial color="#7c3aed" emissive="#7c3aed" emissiveIntensity={0.3} />
        </mesh>
        <mesh position={[0.12, 2.15, 0.25]}>
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={1} />
        </mesh>
        <mesh position={[-0.12, 2.15, 0.25]}>
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={1} />
        </mesh>
        <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.4, 0.6, 32]} />
          <meshStandardMaterial color="#0ea5e9" emissive="#0ea5e9" emissiveIntensity={0.5} transparent opacity={0.5} />
        </mesh>
      </group>
    </group>
  )
})

export default Player
