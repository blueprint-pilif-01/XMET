import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

const IntroAnimation = () => {
  const [showIntro, setShowIntro] = useState(true)

  useEffect(() => {
    const introShown = sessionStorage.getItem('introShown')
    if (introShown) {
      setShowIntro(false)
      return
    }

    const introTimer = setTimeout(() => {
      setShowIntro(false)
      sessionStorage.setItem('introShown', 'true')
    }, 700) // Animation ends at 0.7s

    return () => {
      clearTimeout(introTimer)
    }
  }, [])

  return (
    <AnimatePresence>
      {showIntro && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
          data-site-intro=""
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #ffffff 0%, #fef3c7 50%, #ffffff 100%)'
          }}
        >
          {/* Animated gradient background */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 2, opacity: 0.1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="absolute inset-0 bg-gradient-radial from-yellow-400/20 to-transparent"
          />

          {/* XMET logo with smooth animations */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ 
              duration: 0.3, 
              ease: [0.22, 1, 0.36, 1] // Smooth easing curve
            }}
            className="flex items-center gap-3 relative"
          >
            {/* X with glow effect */}
            <motion.span
              initial={{ scale: 0.7, rotate: -5 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ 
                duration: 0.35, 
                ease: [0.34, 1.56, 0.64, 1] // Bounce effect
              }}
              className="text-8xl md:text-9xl font-black text-yellow-400 relative"
              style={{
                filter: 'drop-shadow(0 0 30px rgba(252, 208, 0, 0.5))',
                textShadow: '0 0 40px rgba(252, 208, 0, 0.3)'
              }}
            >
              X
            </motion.span>

            {/* MET with slide animation */}
            <motion.span
              initial={{ scale: 0.7, x: -20, opacity: 0 }}
              animate={{ scale: 1, x: 0, opacity: 1 }}
              transition={{ 
                duration: 0.35,
                delay: 0.05,
                ease: [0.34, 1.56, 0.64, 1]
              }}
              className="text-8xl md:text-9xl font-black text-gray-800"
            >
              MET
            </motion.span>
          </motion.div>

          {/* Subtle shine effect */}
          <motion.div
            initial={{ x: '-100%', opacity: 0 }}
            animate={{ x: '200%', opacity: [0, 0.5, 0] }}
            transition={{ 
              duration: 0.5,
              delay: 0.1,
              ease: "easeInOut"
            }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            style={{ transform: 'skewX(-20deg)' }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default IntroAnimation