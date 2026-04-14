import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'

function createParticleData(count) {
  const positions = new Float32Array(count * 3)
  const velocities = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 100
    positions[i * 3 + 1] = Math.random() * 30
    positions[i * 3 + 2] = (Math.random() - 0.5) * 100
    velocities[i * 3] = (Math.random() - 0.5) * 0.02
    velocities[i * 3 + 1] = Math.random() * 0.03 + 0.01
    velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.02
  }
  return { positions, velocities }
}

export default function Particles({ count = 300 }) {
  const mesh = useRef()

  const { positions, velocities } = useMemo(() => createParticleData(count), [count])

  useFrame(() => {
    if (!mesh.current) return
    const pos = mesh.current.geometry.attributes.position.array
    for (let i = 0; i < count; i++) {
      pos[i * 3] += velocities[i * 3]
      pos[i * 3 + 1] += velocities[i * 3 + 1]
      pos[i * 3 + 2] += velocities[i * 3 + 2]
      if (pos[i * 3 + 1] > 30) pos[i * 3 + 1] = 0
      if (pos[i * 3] > 50) pos[i * 3] = -50
      if (pos[i * 3] < -50) pos[i * 3] = 50
      if (pos[i * 3 + 2] > 50) pos[i * 3 + 2] = -50
      if (pos[i * 3 + 2] < -50) pos[i * 3 + 2] = 50
    }
    mesh.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.15}
        color="#00d4ff"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  )
}
