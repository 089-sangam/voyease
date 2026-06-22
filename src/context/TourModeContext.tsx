import { createContext, useContext, useState, type ReactNode } from 'react'

type TourMode = 'real' | 'virtual'

interface TourModeContextType {
  mode: TourMode
  setMode: (mode: TourMode) => void
  toggleMode: () => void
}

const TourModeContext = createContext<TourModeContextType | null>(null)

export function TourModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<TourMode>('real')

  const toggleMode = () => setMode((m) => (m === 'real' ? 'virtual' : 'real'))

  return (
    <TourModeContext.Provider value={{ mode, setMode, toggleMode }}>
      {children}
    </TourModeContext.Provider>
  )
}

export function useTourMode() {
  const ctx = useContext(TourModeContext)
  if (!ctx) throw new Error('useTourMode must be used within TourModeProvider')
  return ctx
}
