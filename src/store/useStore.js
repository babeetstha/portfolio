import { create } from 'zustand'

const useStore = create((set) => ({
  currentZone: 'start',
  setCurrentZone: (zone) => set({ currentZone: zone }),
  
  dataCubesCollected: 0,
  collectDataCube: () => set((state) => {
    const newCount = state.dataCubesCollected + 1
    return {
      dataCubesCollected: newCount,
      secretRoomUnlocked: state.secretRoomUnlocked || newCount >= 5,
    }
  }),
  
  secretRoomUnlocked: false,
  unlockSecretRoom: () => set({ secretRoomUnlocked: true }),
  
  isInteracting: false,
  setIsInteracting: (v) => set({ isInteracting: v }),
  
  nearObject: null,
  setNearObject: (obj) => set({ nearObject: obj }),
  
  loadingProgress: 0,
  setLoadingProgress: (p) => set({ loadingProgress: p }),
  
  isLoaded: false,
  setIsLoaded: (v) => set({ isLoaded: v }),
  
  expandedProject: null,
  setExpandedProject: (p) => set({ expandedProject: p }),
}))

export default useStore
