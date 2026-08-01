import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Phone, Mail, MapPin, MessageCircle, FileText, CheckCircle, Wrench } from 'lucide-react'
import { Button } from '../ui/button'

const CTASection = () => {
  return (
    <section id="contact" className="py-12 sm:py-16 lg:py-24 relative overflow-hidden" aria-label="Contact XMET - Solicită ofertă personalizată">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [0, -90, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, filter: "blur(5px)" }}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            style={{ willChange: "opacity, filter" }}
            className="text-white"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black mb-4 sm:mb-6 leading-tight">
              Hai să Creăm
              <br />
              Proiectul Perfect Pentru Tine
            </h2>
            <p className="text-base sm:text-lg lg:text-xl mb-6 sm:mb-8 text-yellow-50 leading-relaxed">
              Începe acum configurarea și primește o ofertă personalizată în 24 de ore. 
              E simplu, rapid și fără obligații.
            </p>

            <Link to="/configurator">
              <Button
                size="xl"
                variant="secondary"
                className="group mb-8 sm:mb-12 text-base sm:text-lg shadow-2xl hover:shadow-3xl w-full sm:w-auto"
              >
                Începe Configurarea
                <ArrowRight className="ml-2 w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>

            {/* Contact Info */}
            <div className="space-y-3 sm:space-y-4">
              <motion.div
                initial={{ opacity: 0, filter: "blur(4px)" }}
                whileInView={{ opacity: 1, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
                style={{ willChange: "opacity, filter" }}
                className="flex items-center gap-3"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs sm:text-sm text-yellow-100">Sună-ne</div>
                  <div className="text-base sm:text-lg font-bold truncate">0758415142</div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, filter: "blur(4px)" }}
                whileInView={{ opacity: 1, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                style={{ willChange: "opacity, filter" }}
                className="flex items-center gap-3"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs sm:text-sm text-yellow-100">Email</div>
                  <div className="text-base sm:text-lg font-bold truncate">comenzi@xmet.ro</div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, filter: "blur(4px)" }}
                whileInView={{ opacity: 1, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                style={{ willChange: "opacity, filter" }}
                className="flex items-center gap-3"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs sm:text-sm text-yellow-100">Locație</div>
                  <div className="text-base sm:text-lg font-bold truncate">Sebiș, jud. Arad, România</div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Content - Feature Cards */}
          <motion.div
            initial={{ opacity: 0, filter: "blur(5px)" }}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            style={{ willChange: "opacity, filter" }}
            className="space-y-3 sm:space-y-4 lg:space-y-6 mt-8 lg:mt-0"
          >
            {[
              {
                title: 'Consultanță Gratuită',
                description: 'Te ajutăm să alegi soluția perfectă pentru tine',
                icon: MessageCircle,
                color: 'from-blue-400 to-blue-600',
              },
              {
                title: 'Ofertă Personalizată',
                description: 'Primești un preț exact, adaptat proiectului tău',
                icon: FileText,
                color: 'from-purple-400 to-purple-600',
              },
              {
                title: 'Garanție 15 Ani pe Vopsea',
                description: 'Investiție sigură, liniște pe termen lung',
                icon: CheckCircle,
                color: 'from-green-400 to-green-600',
              },
              {
                title: 'Montaj Rapid',
                description: 'Echipă cu experiență, lucrare curată și la timp',
                icon: Wrench,
                color: 'from-yellow-400 to-yellow-600',
              },
            ].map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, filter: "blur(5px)" }}
                  whileInView={{ opacity: 1, filter: "blur(0px)" }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.7, delay: index * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
                  whileHover={{ scale: 1.02, x: 10 }}
                  style={{ willChange: "opacity, filter" }}
                  className="glass-morphism bg-white/90 rounded-xl sm:rounded-2xl p-4 sm:p-6 flex items-start gap-3 sm:gap-4 hover:shadow-2xl transition-all duration-300"
                >
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 mb-1">{feature.title}</h3>
                    <p className="text-sm sm:text-base text-gray-600">{feature.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default CTASection
