import { motion } from 'framer-motion'
import useStore from '../store/useStore'

const ZONE_LABELS = {
  start: 'START',
  about: 'ABOUT ZONE',
  skills: 'SKILLS ZONE',
  experience: 'EXPERIENCE ZONE',
  projects: 'PROJECTS ZONE',
  contact: 'CONTACT ZONE',
  secret: 'SECRET ROOM',
}

export default function HUD() {
  const { currentZone, dataCubesCollected, secretRoomUnlocked } = useStore()

  return (
    <div className="fixed top-4 left-4 z-40 space-y-2">
      <motion.div
        key={currentZone}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-black/70 border border-cyan-500/50 rounded-lg px-4 py-2 backdrop-blur-sm"
      >
        <div className="text-xs text-cyan-500 font-mono tracking-widest mb-1">CURRENT ZONE</div>
        <div className="text-white font-bold tracking-wider">{ZONE_LABELS[currentZone] || currentZone.toUpperCase()}</div>
      </motion.div>

      <div className="bg-black/70 border border-purple-500/50 rounded-lg px-4 py-2 backdrop-blur-sm">
        <div className="text-xs text-purple-400 font-mono tracking-widest mb-1">DATA CUBES</div>
        <div className="flex items-center gap-2">
          <span className="text-white font-bold">{dataCubesCollected}</span>
          <span className="text-gray-500">/ 5</span>
          {secretRoomUnlocked && (
            <span className="text-yellow-400 text-xs ml-2">🔓 UNLOCKED</span>
          )}
        </div>
      </div>

      <div className="bg-black/70 border border-gray-700/50 rounded-lg px-3 py-2 backdrop-blur-sm">
        <div className="text-[10px] text-gray-500 font-mono space-y-0.5">
          <div>WASD / ↑↓←→ MOVE</div>
          <div>E INTERACT</div>
          <div>MOUSE LOOK</div>
        </div>
      </div>
    </div>
  )
}
