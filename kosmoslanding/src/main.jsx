import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import disablePrefers from './forceColorScheme'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// disable any prefers-color-scheme rules on load so site colors remain unchanged
disablePrefers()
