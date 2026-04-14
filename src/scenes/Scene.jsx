import { Suspense, useRef, useState, useCallback } from 'react'
import { Canvas } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import { Stars, Preload } from '@react-three/drei'
import * as THREE from 'three'

import GridFloor from './GridFloor'
import Particles from './Particles'
import AboutZone from './AboutZone'
import SkillsZone from './SkillsZone'
import ExperienceZone from './ExperienceZone'
import ProjectsZone from './ProjectsZone'
import ContactZone from './ContactZone'
import DataCubes from './DataCubes'
import SecretRoom from './SecretRoom'
import ZoneBoundaries from './ZoneBoundaries'
import Player from './Player'
import CharacterController from '../controls/CharacterController'

import HUD from '../ui/HUD'
import Minimap from '../ui/Minimap'
import InteractionHint from '../ui/InteractionHint'

import useStore from '../store/useStore'

function SceneContent({ playerRef, onPositionUpdate }) {
  return (
    <>
      <ambientLight intensity={0.2} />
      <hemisphereLight args={['#000820', '#050510', 0.3]} />
      <directionalLight position={[10, 20, 10]} intensity={0.5} color="#ffffff" castShadow />

      <Stars radius={200} depth={80} count={3000} factor={4} saturation={0} fade speed={1} />

      <GridFloor />
      <Particles count={200} />
      <ZoneBoundaries />

      <AboutZone />
      <SkillsZone />
      <ExperienceZone />
      <ProjectsZone />
      <ContactZone />
      <SecretRoom />

      <DataCubes />

      <Player ref={playerRef} />
      <CharacterController playerRef={playerRef} onPositionUpdate={onPositionUpdate} />

      <EffectComposer>
        <Bloom
          intensity={1.2}
          luminanceThreshold={0.2}
          luminanceSmoothing={0.9}
          radius={0.8}
        />
      </EffectComposer>

      <Preload all />
    </>
  )
}

export default function Scene() {
  const playerRef = useRef()
  const [playerPos, setPlayerPos] = useState({ x: 0, z: 0 })
  const { currentZone, nearObject } = useStore()

  const handlePositionUpdate = useCallback((pos) => {
    setPlayerPos({ x: pos.x, z: pos.z })
  }, [])

  return (
    <div className="w-full h-screen bg-black relative">
      <Canvas
        shadows
        camera={{ position: [0, 8, 10], fov: 60, near: 0.1, far: 500 }}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <SceneContent
            playerRef={playerRef}
            onPositionUpdate={handlePositionUpdate}
          />
        </Suspense>
      </Canvas>

      <HUD />
      <Minimap playerPos={playerPos} currentZone={currentZone} />
      <InteractionHint nearObject={nearObject} />
    </div>
  )
}
