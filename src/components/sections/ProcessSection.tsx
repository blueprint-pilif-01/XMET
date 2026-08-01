import { motion } from 'framer-motion'
import { Ruler, Pencil, Cog, Wrench, ArrowRight } from 'lucide-react'
import { Button } from '../ui/button'

const steps = [
  {
    id: 1,
    title: 'Măsurători',
    description: 'Venim la tine acasă pentru măsurători exacte și consultanță gratuită. Fără obligații.',
    icon: Ruler,
    color: 'from-blue-400 to-blue-600',
  },
  {
    id: 2,
    title: 'Proiectare',
    description: 'Creăm împreună soluția perfectă pentru casa ta. Design personalizat, adaptat nevoilor tale.',
    icon: Pencil,
    color: 'from-purple-400 to-purple-600',
  },
  {
    id: 3,
    title: 'Fabricație',
    description: 'Producem gardul tău cu tehnologie modernă și materiale premium. Atenție la fiecare detaliu.',
    icon: Cog,
    color: 'from-yellow-400 to-yellow-600',
  },
  {
    id: 4,
    title: 'Instalare',
    description: 'Montăm rapid și curat. Pleci la muncă, te întorci acasă cu gardul gata. Așa de simplu!',
    icon: Wrench,
    color: 'from-green-400 to-green-600',
  },
]

const ProcessSection = () => {
  return (
    <section id="process" className="py-12 sm:py-16 lg:py-24 bg-white relative overflow-hidden" aria-label="Procesul de lucru XMET - de la măsurători la instalare">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #000 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, filter: "blur(5px)" }}
          whileInView={{ opacity: 1, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ willChange: "opacity, filter" }}
          className="text-center mb-8 sm:mb-12 lg:mb-20"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-3 sm:mb-4">
            Cum <span className="text-gradient">Lucrăm</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            4 pași simpli de la idee la realitate. Tu te relaxezi, 
            noi ne ocupăm de fiecare detaliu.
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 via-purple-400 via-yellow-400 to-green-400 transform -translate-y-1/2 -z-10" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, filter: "blur(5px)" }}
                  whileInView={{ opacity: 1, filter: "blur(0px)" }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.7, delay: index * 0.12, ease: [0.25, 0.1, 0.25, 1] }}
                  style={{ willChange: "opacity, filter" }}
                  className="relative"
                >
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-white border border-gray-200 rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 h-full shadow-md hover:shadow-2xl transition-all duration-300"
                  >
                    {/* Step Number */}
                    <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-lg sm:text-xl font-black text-white">{step.id}</span>
                    </div>

                    {/* Icon */}
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className={`w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-br ${step.color} rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6 shadow-lg`}
                    >
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" />
                    </motion.div>

                    {/* Content */}
                    <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-2 sm:mb-3">{step.title}</h3>
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{step.description}</p>
                  </motion.div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, filter: "blur(5px)" }}
          whileInView={{ opacity: 1, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, delay: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ willChange: "opacity, filter" }}
          className="mt-8 sm:mt-12 lg:mt-16 text-center"
        >
            <div className="bg-white border border-gray-200 shadow-md rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 max-w-2xl mx-auto">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
              Hai să Începem Proiectul Tău
            </h3>
            <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 px-2">
              Tu visezi, noi realizăm. Servicii complete cu garanție de 10 ani.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 text-xs sm:text-sm text-gray-500 mb-6">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span>Răspuns în max 24h</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span>Consultanță gratuită</span>
              </div>
            </div>
            <a href="#contact">
              <Button
                size="xl"
                className="group text-base sm:text-lg shadow-2xl hover:shadow-3xl w-full sm:w-auto"
              >
                Solicită Ofertă Gratuită
                <ArrowRight className="ml-2 w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform" />
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ProcessSection

