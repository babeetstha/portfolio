import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import useStore from '../store/useStore'

const CUBE_POSITIONS = [
  [5, 1, -10],
  [25, 1, 5],
  [-5, 1, 20],
  [-25, 1, -5],
  [38, 1, -38],
]

function DataCube({ position, index }) {
  const meshRef = useRef()
  const [collected, setCollected] = useState(false)
  const { collectDataCube, dataCubesCollected, unlockSecretRoom } = useStore()

  useFrame((_, delta) => {
    if (meshRef.current && !collected) {
      meshRef.current.rotation.x += delta * 0.8
      meshRef.current.rotation.y += delta * 1.2
      meshRef.current.position.y = position[1] + Math.sin(Date.now() * 0.002 + index) * 0.3
    }
  })

  const handleCollect = () => {
    if (!collected) {
      setCollected(true)
      collectDataCube()
      if (dataCubesCollected + 1 >= 5) {
        unlockSecretRoom()
      }
    }
  }

  if (collected) return null

  return (
    <group position={position} onClick={handleCollect}>
      <mesh ref={meshRef}>
        <boxGeometry args={[0.6, 0.6, 0.6]} />
        <meshStandardMaterial
          color="#ffd700"
          emissive="#ffd700"
          emissiveIntensity={0.8}
        />
      </mesh>
      <mesh>
        <boxGeometry args={[0.7, 0.7, 0.7]} />
        <meshStandardMaterial
          color="#ffd700"
          transparent
          opacity={0.1}
          wireframe
        />
      </mesh>
      <Text position={[0, 1.2, 0]} fontSize={0.25} color="#ffd700" anchorX="center">
        DATA CUBE
      </Text>
    </group>
  )
}

export default function DataCubes() {
  return (
    <>
      {CUBE_POSITIONS.map((pos, i) => (
        <DataCube key={i} position={pos} index={i} />
      ))}
    </>
  )
}
