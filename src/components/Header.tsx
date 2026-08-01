import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from './ui/button'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  const navLinks = [
    { name: 'Acasă', sectionId: 'home' },
    { name: 'Galerie', sectionId: 'gallery' },
    { name: 'Proces', sectionId: 'process' },
    { name: 'Testimoniale', sectionId: 'testimonials' },
    { name: 'Contact', sectionId: 'contact' },
  ]

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'glass-morphism shadow-lg py-2 sm:py-3'
            : 'bg-transparent py-3 sm:py-5'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center"
              >
                <span className="text-2xl sm:text-3xl font-black tracking-tight">
                  <span className="text-yellow-400">X</span>
                  <span className="text-gray-800">MET</span>
                </span>
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-4 lg:space-x-8">
              {location.pathname === '/' ? (
                <>
                  {navLinks.map((link) => (
                    <button
                      key={link.sectionId}
                      onClick={() => scrollToSection(link.sectionId)}
                      className="text-sm lg:text-base text-gray-700 hover:text-yellow-500 transition-colors font-medium"
                      aria-label={`Navighează la secțiunea ${link.name}`}
                    >
                      {link.name}
                    </button>
                  ))}
                </>
              ) : (
                <Link
                  to="/"
                  className="text-sm lg:text-base text-gray-700 hover:text-yellow-500 transition-colors font-medium"
                >
                  Acasă
                </Link>
              )}
              <a
                href="https://xmet.ro"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm lg:text-base font-semibold text-yellow-600 border border-yellow-400 bg-yellow-50 hover:bg-yellow-100 px-4 py-2 rounded-lg transition-all duration-200"
              >
                Vezi Magazin
              </a>
              <Link to="/configurator">
                <Button size="lg" className="shadow-lg text-sm lg:text-base">
                  Configurator
                </Button>
              </Link>
            </nav>

            {/* Mobile: Magazin button + hamburger */}
            <div className="md:hidden flex items-center gap-3 z-50">
              <a
                href="https://xmet.ro"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-yellow-600 border border-yellow-400 bg-yellow-50 hover:bg-yellow-100 px-3 py-1.5 rounded-lg transition-all duration-200"
              >
                Vezi Magazin
              </a>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-gray-700 hover:text-yellow-500 transition-colors"
                aria-label={isMobileMenuOpen ? "Închide meniu" : "Deschide meniu"}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-lg"
          >
            <motion.nav
              initial={{ y: '-100vh' }}
              animate={{ y: 0 }}
              exit={{ y: '-100vh' }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="h-full flex flex-col items-center justify-center space-y-8"
            >
              {location.pathname === '/' ? (
                <>
                  {navLinks.map((link, i) => (
                    <motion.button
                      key={link.sectionId}
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + i * 0.1 }}
                      onClick={() => scrollToSection(link.sectionId)}
                      className="text-white text-2xl sm:text-3xl font-medium hover:text-yellow-400 transition-colors"
                      aria-label={`Navighează la secțiunea ${link.name}`}
                    >
                      {link.name}
                    </motion.button>
                  ))}
                </>
              ) : (
                <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                  <Link
                    to="/"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-white text-2xl sm:text-3xl font-medium hover:text-yellow-400 transition-colors"
                  >
                    Acasă
                  </Link>
                </motion.div>
              )}
              <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + (location.pathname === '/' ? navLinks.length : 1) * 0.1 }}>
                <Link to="/configurator" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button size="xl" variant="outline" className="text-lg sm:text-xl w-full bg-transparent text-white hover:bg-yellow-400 hover:text-black border-2 border-white hover:border-yellow-400 px-8">
                    Configurator
                  </Button>
                </Link>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Header
