import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Vector3, MathUtils } from 'three'
import useStore from '../store/useStore'

const SPEED = 8
const ZONES = [
  { id: 'about', position: [0, 0, -30] },
  { id: 'skills', position: [30, 0, 0] },
  { id: 'experience', position: [0, 0, 30] },
  { id: 'projects', position: [-30, 0, 0] },
  { id: 'contact', position: [0, 0, 0] },
  { id: 'secret', position: [40, 0, -40] },
]

export default function CharacterController({ playerRef, onPositionUpdate }) {
  const keysRef = useRef({})
  const yawRef = useRef(0)
  const { camera, gl } = useThree()
  const setCurrentZone = useStore((s) => s.setCurrentZone)

  useEffect(() => {
    const onKeyDown = (e) => { keysRef.current[e.code] = true }
    const onKeyUp = (e) => { keysRef.current[e.code] = false }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
    }
  }, [])

  useEffect(() => {
    const canvas = gl.domElement
    const onMouseMove = (e) => {
      if (document.pointerLockElement === canvas) {
        yawRef.current -= e.movementX * 0.002
      }
    }
    const onClick = () => canvas.requestPointerLock()
    canvas.addEventListener('mousemove', onMouseMove)
    canvas.addEventListener('click', onClick)
    return () => {
      canvas.removeEventListener('mousemove', onMouseMove)
      canvas.removeEventListener('click', onClick)
    }
  }, [gl])

  useFrame((_, delta) => {
    if (!playerRef.current) return
    const keys = keysRef.current
    const forward = new Vector3(-Math.sin(yawRef.current), 0, -Math.cos(yawRef.current))
    const right = new Vector3(Math.cos(yawRef.current), 0, -Math.sin(yawRef.current))
    const move = new Vector3()

    if (keys['KeyW'] || keys['ArrowUp']) move.add(forward)
    if (keys['KeyS'] || keys['ArrowDown']) move.sub(forward)
    if (keys['KeyA'] || keys['ArrowLeft']) move.sub(right)
    if (keys['KeyD'] || keys['ArrowRight']) move.add(right)

    if (move.length() > 0) {
      move.normalize().multiplyScalar(SPEED * delta)
      const newPos = playerRef.current.position.clone().add(move)
      newPos.x = MathUtils.clamp(newPos.x, -55, 55)
      newPos.z = MathUtils.clamp(newPos.z, -55, 55)
      playerRef.current.position.copy(newPos)
    }

    if (playerRef.current.children[0]) {
      playerRef.current.children[0].rotation.y = yawRef.current
    }

    const camTarget = playerRef.current.position.clone()
    camTarget.y += 8
    const camOffset = new Vector3(
      -Math.sin(yawRef.current) * -5,
      0,
      -Math.cos(yawRef.current) * -5
    )
    const desiredCamPos = camTarget.clone().add(camOffset).add(new Vector3(0, 3, 0))
    camera.position.lerp(desiredCamPos, 0.1)
    camera.lookAt(playerRef.current.position.clone().add(new Vector3(0, 2, 0)))

    const pos = playerRef.current.position
    const closest = ZONES.reduce((best, zone) => {
      const d = new Vector3(...zone.position).distanceTo(pos)
      return d < best.dist ? { ...zone, dist: d } : best
    }, { dist: Infinity })
    if (closest.dist < 12) setCurrentZone(closest.id)
    else setCurrentZone('start')

    onPositionUpdate?.(pos)
  })

  return null
}
