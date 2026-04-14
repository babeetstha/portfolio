import { motion } from 'framer-motion'

export default function MobileFallback() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-sm"
      >
        <div className="text-6xl mb-6">🖥️</div>
        <h1 className="text-3xl font-bold text-cyan-400 mb-2">BABIT SHRESTHA</h1>
        <p className="text-purple-400 mb-6">Software Engineer | SQL · ETL · Backend</p>

        <div className="bg-gray-900 rounded-xl p-6 border border-cyan-500/30 mb-6 text-left space-y-4">
          <div>
            <h2 className="text-cyan-400 font-bold mb-2">About</h2>
            <p className="text-gray-300 text-sm">Backend engineer specializing in SQL, ETL pipelines, and database architecture based in Kathmandu, Nepal.</p>
          </div>
          <div>
            <h2 className="text-cyan-400 font-bold mb-2">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {['MS SQL', 'Oracle', 'Python', 'ETL', 'Pentaho', 'JavaScript', 'Bash'].map((s) => (
                <span key={s} className="bg-cyan-900/50 text-cyan-400 text-xs px-2 py-1 rounded">{s}</span>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-cyan-400 font-bold mb-2">Experience</h2>
            <p className="text-gray-300 text-sm font-semibold">CAS Total Solutions</p>
            <p className="text-gray-500 text-xs">Software Engineer · 2022 - Present</p>
          </div>
          <div>
            <h2 className="text-cyan-400 font-bold mb-2">Contact</h2>
            <p className="text-gray-300 text-sm">Kathmandu, Nepal</p>
            <p className="text-gray-300 text-sm">github.com/babeetstha</p>
          </div>
        </div>

        <p className="text-gray-600 text-sm">
          For the full 3D interactive experience, visit on desktop with a mouse and keyboard.
        </p>
      </motion.div>
    </div>
  )
}
