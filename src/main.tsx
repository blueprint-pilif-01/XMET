import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { initAnalytics } from './lib/analytics'

// Force cache refresh - version bump
console.log('🔧 XMET Configurator v3.0 - SMTP Email with PHPMailer - Build: ' + new Date().toISOString())

initAnalytics()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
