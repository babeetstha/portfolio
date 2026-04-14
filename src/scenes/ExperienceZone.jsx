import { Text, RoundedBox, Float } from '@react-three/drei'

const EXPERIENCES = [
  {
    company: 'CAS Total Solutions',
    role: 'Software Engineer',
    period: '2022 - Present',
    desc: 'SQL optimization, ETL pipelines,\ndatabase design and backend dev.',
    color: '#0ea5e9',
    highlight: true,
    position: [-15, 0, 0],
  },
  {
    company: 'Freelance',
    role: 'Backend Developer',
    period: '2020 - 2022',
    desc: 'Web applications, data processing,\nPython scripting and automation.',
    color: '#a855f7',
    highlight: false,
    position: [0, 0, 0],
  },
  {
    company: 'Internship',
    role: 'Junior Developer',
    period: '2019 - 2020',
    desc: 'Learning full-stack development,\ndatabases, and software engineering.',
    color: '#10b981',
    highlight: false,
    position: [15, 0, 0],
  },
]

function ExperienceCard({ exp }) {
  return (
    <group position={exp.position}>
      <Float speed={1} floatIntensity={0.2}>
        <RoundedBox args={[9, 6, 0.2]} radius={0.15} position={[0, 3.5, 0]}>
          <meshStandardMaterial
            color="#000820"
            emissive={exp.color}
            emissiveIntensity={exp.highlight ? 0.15 : 0.05}
          />
        </RoundedBox>

        <RoundedBox args={[9.2, 6.2, 0.1]} radius={0.15} position={[0, 3.5, -0.15]}>
          <meshStandardMaterial
            color={exp.color}
            emissive={exp.color}
            emissiveIntensity={exp.highlight ? 1 : 0.3}
            transparent
            opacity={0.3}
          />
        </RoundedBox>

        <Text position={[0, 6, 0.15]} fontSize={0.4} color={exp.color} anchorX="center">
          {exp.company}
        </Text>
        <Text position={[0, 5.3, 0.15]} fontSize={0.28} color="white" anchorX="center">
          {exp.role}
        </Text>
        <Text position={[0, 4.7, 0.15]} fontSize={0.22} color="#94a3b8" anchorX="center">
          {exp.period}
        </Text>
        <Text position={[0, 3.8, 0.15]} fontSize={0.18} color="#64748b" anchorX="center" maxWidth={8}>
          {exp.desc}
        </Text>
      </Float>

      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 1, 8]} />
        <meshStandardMaterial color={exp.color} emissive={exp.color} emissiveIntensity={0.5} />
      </mesh>

      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial color={exp.color} emissive={exp.color} emissiveIntensity={1} />
      </mesh>
    </group>
  )
}

export default function ExperienceZone() {
  return (
    <group position={[0, 0, 30]}>
      <pointLight position={[0, 5, 0]} color="#0ea5e9" intensity={2} distance={25} />

      <Float speed={2} floatIntensity={0.5}>
        <Text
          position={[0, 10, 0]}
          fontSize={1.2}
          color="#0ea5e9"
          anchorX="center"
        >
          ◆ EXPERIENCE ZONE ◆
        </Text>
      </Float>

      <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.03, 0.03, 35, 8]} />
        <meshStandardMaterial color="#0ea5e9" emissive="#0ea5e9" emissiveIntensity={0.3} transparent opacity={0.5} />
      </mesh>

      {EXPERIENCES.map((exp, i) => (
        <ExperienceCard key={i} exp={exp} />
      ))}
    </group>
  )
}
