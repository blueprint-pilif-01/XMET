import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Shield, Award, Wrench } from 'lucide-react'
import { Button } from '../ui/button'
import DarkVeil from '../DarkVeil'

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 pb-16 overflow-hidden" aria-label="Hero section - Garduri și Porți din Aluminiu XMET">
      <div className="absolute inset-0 z-0">
        <DarkVeil speed={1.6} noiseIntensity={0.05} scanlineIntensity={0.05} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 sm:space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black leading-tight">
                <span className="text-gray-900">Garduri și Porți</span>
                <br />
                <span className="text-gradient">din Aluminiu</span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-base sm:text-lg lg:text-xl text-gray-600 leading-relaxed"
            >
              Transformă-ți casa într-un loc mai sigur și mai frumos. 
              Soluții premium personalizate, fabricate cu atenție la detalii.
            </motion.p>

            {/* Feature Pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-wrap gap-2 sm:gap-3 lg:gap-4"
            >
              <div className="flex items-center gap-2 glass-morphism px-3 sm:px-4 py-2 sm:py-3 rounded-full">
                <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500 flex-shrink-0" />
                <span className="text-xs sm:text-sm font-medium whitespace-nowrap">Garanție 10 ani</span>
              </div>
              <div className="flex items-center gap-2 glass-morphism px-3 sm:px-4 py-2 sm:py-3 rounded-full">
                <Award className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500 flex-shrink-0" />
                <span className="text-xs sm:text-sm font-medium whitespace-nowrap">Calitate Premium</span>
              </div>
              <div className="flex items-center gap-2 glass-morphism px-3 sm:px-4 py-2 sm:py-3 rounded-full">
                <Wrench className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500 flex-shrink-0" />
                <span className="text-xs sm:text-sm font-medium whitespace-nowrap">Montaj Profesional</span>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link to="/configurator">
                <Button size="xl" className="group w-full sm:w-auto">
                  Configurează-ți Proiectul
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button
                size="xl"
                variant="outline"
                className="w-full sm:w-auto glass-morphism"
                onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Explorează Galeria
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Content - Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative mt-8 lg:mt-0"
          >
            {/* Main Image Container - No floating animation */}
            <div className="relative glass-morphism rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl mx-4 sm:mx-0">
              <div className="aspect-[4/5] relative overflow-hidden">
                <img 
                  src="/hero.png" 
                  alt="Garduri și Porți din Aluminiu XMET - Soluții Premium Personalizate"
                  className="absolute inset-0 w-full h-full object-cover object-left object-top scale-150 translate-x-24"
                  loading="eager"
                />
                {/* Optional overlay for better text readability if needed */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
            </div>

            {/* Stats Cards - Symmetrically Positioned */}
            {/* Bottom Left */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="absolute bottom-4 sm:bottom-8 -left-2 sm:-left-6 glass-morphism rounded-xl sm:rounded-2xl p-3 sm:p-5 shadow-xl"
            >
              <div className="text-2xl sm:text-3xl font-black text-yellow-500 mb-0 sm:mb-1">500+</div>
              <div className="text-xs sm:text-sm text-gray-600 font-medium whitespace-nowrap">Proiecte Finalizate</div>
            </motion.div>

            {/* Top Right */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="absolute top-4 sm:top-8 -right-2 sm:-right-6 glass-morphism rounded-xl sm:rounded-2xl p-3 sm:p-5 shadow-xl"
            >
              <div className="text-2xl sm:text-3xl font-black text-yellow-500 mb-0 sm:mb-1">100%</div>
              <div className="text-xs sm:text-sm text-gray-600 font-medium whitespace-nowrap">Satisfacție Client</div>
            </motion.div>
          </motion.div>
        </div>
      </div>

    </section>
  )
}

export default HeroSection

