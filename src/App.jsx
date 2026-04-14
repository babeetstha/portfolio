import { useState, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import LoadingScreen from './ui/LoadingScreen'
import MobileFallback from './ui/MobileFallback'
import Scene from './scenes/Scene'

function useIsMobile() {
  return window.innerWidth < 768
}

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const isMobile = useIsMobile()

  const handleLoadComplete = useCallback(() => {
    setLoaded(true)
  }, [])

  if (isMobile) {
    return <MobileFallback />
  }

  return (
    <div className="w-full h-screen overflow-hidden bg-black">
      <AnimatePresence>
        {!loaded && <LoadingScreen onComplete={handleLoadComplete} />}
      </AnimatePresence>
      {loaded && <Scene />}
    </div>
  )
}
