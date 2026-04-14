import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, RoundedBox, Float } from '@react-three/drei'
import useStore from '../store/useStore'

export default function SecretRoom() {
  const { secretRoomUnlocked } = useStore()
  const doorRef = useRef()

  useFrame((_, delta) => {
    if (doorRef.current) {
      if (secretRoomUnlocked) {
        doorRef.current.rotation.y = Math.min(doorRef.current.rotation.y + delta * 2, Math.PI / 2)
      }
    }
  })

  return (
    <group position={[40, 0, -40]}>
      <pointLight position={[0, 5, 0]} color="#ffd700" intensity={secretRoomUnlocked ? 3 : 0.5} distance={15} />

      <group ref={doorRef} position={[0, 2, 5]}>
        <mesh>
          <boxGeometry args={[3, 4, 0.2]} />
          <meshStandardMaterial
            color="#1a0a00"
            emissive="#ffd700"
            emissiveIntensity={secretRoomUnlocked ? 0.5 : 0.1}
          />
        </mesh>
        <Text position={[0, 0, 0.15]} fontSize={0.3} color="#ffd700" anchorX="center">
          {secretRoomUnlocked ? 'OPEN' : 'LOCKED'}
        </Text>
        <Text position={[0, -0.6, 0.15]} fontSize={0.18} color="#94a3b8" anchorX="center">
          {secretRoomUnlocked ? 'Welcome!' : 'Collect 5 data cubes'}
        </Text>
      </group>

      {secretRoomUnlocked && (
        <Float speed={1} floatIntensity={0.3}>
          <group position={[0, 3, -3]}>
            <RoundedBox args={[10, 6, 0.2]} radius={0.1}>
              <meshStandardMaterial color="#0a0500" emissive="#ffd700" emissiveIntensity={0.1} />
            </RoundedBox>
            <Text position={[0, 2, 0.15]} fontSize={0.5} color="#ffd700" anchorX="center">
              ACHIEVEMENT UNLOCKED
            </Text>
            <Text position={[0, 1.2, 0.15]} fontSize={0.3} color="white" anchorX="center">
              Data Archaeologist
            </Text>
            <Text position={[0, 0.5, 0.15]} fontSize={0.2} color="#94a3b8" anchorX="center" maxWidth={9}>
              You found all 5 data cubes hidden in this digital world.
            </Text>
            <Text position={[0, -0.2, 0.15]} fontSize={0.2} color="#94a3b8" anchorX="center" maxWidth={9}>
              I love solving complex data problems and building elegant backend solutions.
            </Text>
            <Text position={[0, -1.1, 0.15]} fontSize={0.25} color="#ffd700" anchorX="center">
              - Babit Shrestha
            </Text>
          </group>
        </Float>
      )}

      {[[-6, 0, -6], [6, 0, -6], [-6, 0, 6], [6, 0, 6]].map((pos, i) => (
        <mesh key={i} position={pos}>
          <cylinderGeometry args={[0.1, 0.1, 6, 8]} />
          <meshStandardMaterial color="#ffd700" emissive="#ffd700" emissiveIntensity={0.3} />
        </mesh>
      ))}

      <Float speed={2} floatIntensity={0.5}>
        <Text
          position={[0, 8, 0]}
          fontSize={0.8}
          color="#ffd700"
          anchorX="center"
        >
          ◆ SECRET ROOM ◆
        </Text>
      </Float>
    </group>
  )
}
