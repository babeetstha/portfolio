import { useState } from 'react'
import { Text, RoundedBox, Float, Html } from '@react-three/drei'
import useStore from '../store/useStore'

const PROJECTS = [
  {
    id: 'sms',
    title: 'School Management System',
    tech: 'PHP · MySQL · Bootstrap',
    desc: 'Full-featured school management system with student records, attendance tracking, grade management, and reporting features.',
    color: '#0ea5e9',
    position: [-8, 3, 0],
    icon: '🏫',
  },
  {
    id: 'food',
    title: 'Food Ordering System',
    tech: 'Django · PostgreSQL · REST API',
    desc: 'Online food ordering platform with restaurant management, menu handling, order tracking, and payment integration.',
    color: '#f59e0b',
    position: [0, 3, -5],
    icon: '🍕',
  },
  {
    id: 'shop',
    title: 'Online Shop',
    tech: 'Python · Flask · SQLite',
    desc: 'E-commerce platform built with Python and Flask. Features product catalog, shopping cart, user auth, and order management.',
    color: '#10b981',
    position: [8, 3, 0],
    icon: '🛒',
  },
]

function ProjectCard({ project }) {
  const [hovered, setHovered] = useState(false)
  const { expandedProject, setExpandedProject } = useStore()
  const isExpanded = expandedProject === project.id

  return (
    <Float speed={1} floatIntensity={0.3}>
      <group
        position={project.position}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={() => setExpandedProject(isExpanded ? null : project.id)}
      >
        <RoundedBox args={[6, 4, 0.2]} radius={0.1}>
          <meshStandardMaterial
            color="#000820"
            emissive={project.color}
            emissiveIntensity={hovered || isExpanded ? 0.2 : 0.05}
          />
        </RoundedBox>

        <RoundedBox args={[6.2, 4.2, 0.1]} position={[0, 0, -0.12]}>
          <meshStandardMaterial
            color={project.color}
            emissive={project.color}
            emissiveIntensity={hovered || isExpanded ? 0.8 : 0.2}
            transparent
            opacity={0.25}
          />
        </RoundedBox>

        <Text position={[0, 1.2, 0.15]} fontSize={0.5} color="#ffffff" anchorX="center">
          {project.icon}
        </Text>
        <Text position={[0, 0.4, 0.15]} fontSize={0.25} color={project.color} anchorX="center" maxWidth={5.5}>
          {project.title}
        </Text>
        <Text position={[0, -0.2, 0.15]} fontSize={0.18} color="#94a3b8" anchorX="center">
          {project.tech}
        </Text>
        <Text position={[0, -0.7, 0.15]} fontSize={0.14} color="#64748b" anchorX="center">
          {hovered ? 'Click to expand' : ''}
        </Text>

        {isExpanded && (
          <Html center position={[0, 6, 0]}>
            <div className="bg-black/90 border border-cyan-500/50 rounded-xl p-4 w-72 backdrop-blur-sm">
              <h3 className="text-cyan-400 font-bold mb-2">{project.title}</h3>
              <p className="text-purple-400 text-sm mb-3">{project.tech}</p>
              <p className="text-gray-300 text-sm leading-relaxed">{project.desc}</p>
              <button
                onClick={() => setExpandedProject(null)}
                className="mt-3 text-xs text-gray-500 hover:text-gray-300"
              >
                ✕ Close
              </button>
            </div>
          </Html>
        )}
      </group>
    </Float>
  )
}

export default function ProjectsZone() {
  return (
    <group position={[-30, 0, 0]}>
      <pointLight position={[0, 5, 0]} color="#f59e0b" intensity={2} distance={20} />

      <Float speed={2} floatIntensity={0.5}>
        <Text
          position={[0, 10, 0]}
          fontSize={1.2}
          color="#f59e0b"
          anchorX="center"
        >
          ◆ PROJECTS ZONE ◆
        </Text>
      </Float>

      {PROJECTS.map((project, i) => (
        <ProjectCard key={i} project={project} />
      ))}
    </group>
  )
}
