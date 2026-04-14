const ZONES = [
  { id: 'about', label: 'ABOUT', x: 50, y: 20 },
  { id: 'skills', label: 'SKILLS', x: 80, y: 50 },
  { id: 'experience', label: 'EXP', x: 50, y: 80 },
  { id: 'projects', label: 'PROJ', x: 20, y: 50 },
  { id: 'contact', label: 'CTR', x: 50, y: 50 },
  { id: 'secret', label: '???', x: 80, y: 20 },
]

export default function Minimap({ playerPos, currentZone }) {
  const SCALE = 0.5

  const mapX = Math.max(5, Math.min(95, 50 + (playerPos?.x || 0) * SCALE))
  const mapY = Math.max(5, Math.min(95, 50 + (playerPos?.z || 0) * SCALE))

  return (
    <div className="fixed top-4 right-4 z-40 w-36 h-36 bg-black/70 border border-cyan-500/50 rounded-lg overflow-hidden backdrop-blur-sm">
      <div className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'linear-gradient(cyan 1px, transparent 1px), linear-gradient(90deg, cyan 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }}
      />
      {ZONES.map((zone) => (
        <div
          key={zone.id}
          className={`absolute text-[8px] font-bold transition-all ${currentZone === zone.id ? 'text-cyan-400' : 'text-gray-600'}`}
          style={{ left: `${zone.x}%`, top: `${zone.y}%`, transform: 'translate(-50%, -50%)' }}
        >
          {zone.label}
        </div>
      ))}
      <div
        className="absolute w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_6px_cyan] transition-all duration-100"
        style={{ left: `${mapX}%`, top: `${mapY}%`, transform: 'translate(-50%, -50%)' }}
      />
      <div className="absolute bottom-1 left-1 text-[8px] text-cyan-500/70 font-mono">MINIMAP</div>
    </div>
  )
}
