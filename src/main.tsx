import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'

// The page is pre-rendered at build time for crawlers. Values on the dashboard are
// randomised per visit, so we render fresh rather than hydrating (which would mismatch).
const root = document.getElementById('root')!
ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
