import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { useTourMode } from '../../context/TourModeContext'
import Header from './Header'
import Footer from './Footer'
import AIChatbotButton from '../shared/AIChatbotButton'
import WelcomePopup from '../shared/WelcomePopup'
import VirtualTourView from '../virtual/VirtualTourView'

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const { mode } = useTourMode()
  const showVirtual = mode === 'virtual' && location.pathname === '/'

  return (
    <>
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main key={location.pathname}>
        {showVirtual ? <VirtualTourView /> : <Outlet />}
      </main>
      <Footer />
      <AIChatbotButton />
      {location.pathname === '/' && mode === 'real' && <WelcomePopup />}
    </>
  )
}
