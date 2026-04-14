function ZoneArea({ position, size = [20, 8, 20], color = '#0ea5e9' }) {
  return (
    <group position={position}>
      <mesh position={[0, 4, 0]}>
        <boxGeometry args={[size[0], size[1], size[2]]} />
        <meshStandardMaterial
          color={color}
          transparent
          opacity={0.02}
        />
      </mesh>
      {[
        [-size[0]/2, 0, -size[2]/2],
        [size[0]/2, 0, -size[2]/2],
        [-size[0]/2, 0, size[2]/2],
        [size[0]/2, 0, size[2]/2],
      ].map((pos, i) => (
        <mesh key={i} position={[pos[0], 4, pos[2]]}>
          <cylinderGeometry args={[0.08, 0.08, size[1], 8]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} transparent opacity={0.7} />
        </mesh>
      ))}
    </group>
  )
}

export default function ZoneBoundaries() {
  return (
    <>
      <ZoneArea position={[0, 0, -30]} color="#0ea5e9" />
      <ZoneArea position={[30, 0, 0]} color="#10b981" />
      <ZoneArea position={[0, 0, 30]} color="#0ea5e9" />
      <ZoneArea position={[-30, 0, 0]} color="#f59e0b" />
      <ZoneArea position={[0, 0, 0]} color="#a855f7" />
      <ZoneArea position={[40, 0, -40]} size={[15, 8, 15]} color="#ffd700" />
    </>
  )
}
