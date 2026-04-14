import { Grid } from '@react-three/drei'

export default function GridFloor() {
  return (
    <>
      <Grid
        args={[120, 120]}
        cellSize={2}
        cellThickness={0.5}
        cellColor="#0ea5e9"
        sectionSize={10}
        sectionThickness={1}
        sectionColor="#7c3aed"
        fadeDistance={80}
        fadeStrength={1}
        followCamera={false}
        position={[0, 0, 0]}
      />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial color="#050510" />
      </mesh>
    </>
  )
}
