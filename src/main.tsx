import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { initAnalytics } from './lib/analytics'

// Force cache refresh - version bump
console.log('🔧 XMET Configurator v3.0 - SMTP Email with PHPMailer - Build: ' + new Date().toISOString())

initAnalytics()

const root = document.getElementById("root")!;
const application = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
const path = window.location.pathname.replace(/\/index\.html$/, "").replace(/\/+$/, "") || "/";
if (root.dataset.renderedRoute === path) {
  ReactDOM.hydrateRoot(root, application);
} else {
  ReactDOM.createRoot(root).render(application);
}
