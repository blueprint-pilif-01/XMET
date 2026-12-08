import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import LandingPage from './pages/LandingPage'
import ConfiguratorPage from './pages/ConfiguratorPage'
import IntroAnimation from './components/IntroAnimation'
import './App.css'

function App({ RouterComponent = Router }: { RouterComponent?: typeof Router } = {}) {
  return (
    <RouterComponent>
      <IntroAnimation />
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
        <Header />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/configurator" element={<ConfiguratorPage />} />
        </Routes>
      </div>
    </RouterComponent>
  )
}

export default App

