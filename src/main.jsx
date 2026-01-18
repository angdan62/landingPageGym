import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { NavBar, MainContent } from './components/index.js'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <>
      <NavBar/>
      <MainContent/>
    </>
  </StrictMode>,
)
