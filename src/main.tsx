import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { TourModeProvider } from './context/TourModeContext'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TourModeProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </TourModeProvider>
  </StrictMode>,
)
