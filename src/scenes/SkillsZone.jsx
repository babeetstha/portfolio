import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Float } from '@react-three/drei'

const SKILLS = [
  { category: 'Databases', items: ['MS SQL', 'Oracle', 'PostgreSQL'], color: '#0ea5e9', position: [-8, 3, 0] },
  { category: 'SQL', items: ['Queries', 'Optimization', 'Stored Procs', 'Indexing'], color: '#10b981', position: [0, 3, -4] },
  { category: 'ETL', items: ['Pentaho', 'SSIS', 'Data Pipelines', 'Integration'], color: '#f59e0b', position: [8, 3, 0] },
  { category: 'Programming', items: ['Python', 'JavaScript', 'C/C++', 'Bash'], color: '#a855f7', position: [0, 3, 4] },
]

function SkillOrb({ skill, index }) {
  const meshRef = useRef()
  const [hovered, setHovered] = useState(false)

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * (hovered ? 1 : 0.3)
      meshRef.current.rotation.x += delta * 0.15
    }
  })

  return (
    <Float speed={1.5 + index * 0.2} floatIntensity={0.4} rotationIntensity={0.1}>
      <group position={skill.position}>
        <mesh
          ref={meshRef}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
        >
          <octahedronGeometry args={[0.8]} />
          <meshStandardMaterial
            color={skill.color}
            emissive={skill.color}
            emissiveIntensity={hovered ? 0.8 : 0.3}
            wireframe={hovered}
          />
        </mesh>

        <Text
          position={[0, 1.4, 0]}
          fontSize={0.3}
          color={skill.color}
          anchorX="center"
        >
          {skill.category}
        </Text>

        {skill.items.map((item, i) => (
          <Text
            key={i}
            position={[0, 0.8 - i * 0.3, 0.85]}
            fontSize={0.18}
            color="white"
            anchorX="center"
          >
            {item}
          </Text>
        ))}
      </group>
    </Float>
  )
}

export default function SkillsZone() {
  return (
    <group position={[30, 0, 0]}>
      <pointLight position={[0, 5, 0]} color="#10b981" intensity={2} distance={20} />

      <Float speed={2} floatIntensity={0.5}>
        <Text
          position={[0, 10, 0]}
          fontSize={1.2}
          color="#10b981"
          anchorX="center"
        >
          ◆ SKILLS ZONE ◆
        </Text>
      </Float>

      {SKILLS.map((skill, i) => (
        <SkillOrb key={i} skill={skill} index={i} />
      ))}

      <mesh position={[0, -0.05, 0]} receiveShadow>
        <cylinderGeometry args={[12, 12, 0.1, 32]} />
        <meshStandardMaterial color="#001a2e" emissive="#10b981" emissiveIntensity={0.05} />
      </mesh>
    </group>
  )
}
