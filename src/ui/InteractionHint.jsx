import { motion, AnimatePresence } from 'framer-motion'

export default function InteractionHint({ nearObject }) {
  return (
    <AnimatePresence>
      {nearObject && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 flex items-center gap-3 bg-black/80 border border-cyan-500/50 rounded-full px-6 py-3 backdrop-blur-sm"
        >
          <div className="w-8 h-8 flex items-center justify-center border-2 border-cyan-400 rounded text-cyan-400 font-bold text-sm animate-pulse">
            E
          </div>
          <span className="text-white text-sm font-mono">Press E to interact with {nearObject}</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
