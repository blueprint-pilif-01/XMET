import { motion } from 'framer-motion'
import { Award, Target, Heart, TrendingUp, Users, Hammer, MapPin, Star, Shield, Zap, Sparkles } from 'lucide-react'
import { Button } from '../ui/button'

const AboutSection = () => {
  return (
    <section id="about" className="relative overflow-hidden bg-white" aria-label="Despre XMET - Povestea noastră și misiunea companiei">
      {/* Hero Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-50 via-white to-blue-50" />

      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-200 rounded-full blur-3xl opacity-20" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-20" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12 sm:py-16 lg:py-24">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center mb-12 sm:mb-16 lg:mb-20"
        >
          <div className="inline-block mb-4">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-100 text-yellow-700 rounded-full text-sm font-semibold">
              <Star className="w-4 h-4" />
              Din 2011 în România
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-black text-gray-900 mb-4 sm:mb-6">
            Povestea <span className="text-gradient">XMET</span>
          </h2>
          <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            De peste un deceniu, transformăm visuri în realitate prin pasiune și profesionalism.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16 lg:mb-20"
        >
          {[
            { number: '14+', label: 'Ani Experiență', icon: Award, color: 'from-purple-400 to-purple-600' },
            { number: '500+', label: 'Clienți Mulțumiți', icon: Users, color: 'from-blue-400 to-blue-600' },
            { number: '500+', label: 'Proiecte Finalizate', icon: Hammer, color: 'from-yellow-400 to-yellow-600' },
            { number: '15', label: 'Ani Garanție pe Vopsea', icon: Star, color: 'from-green-400 to-green-600' },
          ].map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass-morphism rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300"
              >
                <div className={`w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg`}>
                  <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                </div>
                <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 mb-1">{stat.number}</div>
                <div className="text-xs sm:text-sm text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Main Story Section */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-12 sm:mb-16 lg:mb-20">
          {/* Story Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="glass-morphism rounded-3xl p-8 sm:p-10 lg:p-12 h-full border-2 border-yellow-100 hover:border-yellow-200 transition-all duration-300">
              {/* Year Badge */}
              <div className="absolute -top-4 -left-4 w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl flex items-center justify-center shadow-xl transform rotate-12">
                <span className="text-2xl font-black text-white transform -rotate-12">2011</span>
              </div>

              <div className="flex items-center gap-4 mb-6 mt-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">Povestea Noastră</h3>
              </div>

              <div className="space-y-4 text-base sm:text-lg text-gray-700 leading-relaxed">
                <p>
                  Povestea <strong>Cesandy M-Group SRL</strong>, compania din spatele brandului <strong className="text-gradient">XMET</strong>, a început în <strong>2011</strong>, în vestul României, la <span className="inline-flex items-center gap-1"><MapPin className="w-4 h-4 inline text-yellow-600" /> Sebiș, județul Arad</span>.
                </p>
                <p>
                  Atunci am pornit cu producția de garduri, porți, balustrade și scări metalice, realizate într-un atelier mic, dar cu multă pasiune și atenție la detalii.
                </p>
                <p>
                  Cu timpul, experiența și seriozitatea ne-au ajutat să ne dezvoltăm, iar ceea ce a început ca o afacere locală s-a transformat într-un <strong className="text-yellow-600">brand recunoscut la nivel național</strong>.
                </p>
                <div className="pt-4 border-t-2 border-gray-100">
                  <p className="text-sm text-gray-600 italic">
                    Astăzi, în atelierul propriu specializat, producem și personalizăm garduri și porți din fier forjat și aluminiu, adaptate fiecărui proiect.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="glass-morphism rounded-3xl p-8 sm:p-10 lg:p-12 h-full bg-gradient-to-br from-yellow-50 to-white border-2 border-yellow-100 hover:border-yellow-200 transition-all duration-300">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">Misiunea Noastră</h3>
              </div>

              <div className="space-y-4 text-base sm:text-lg text-gray-700 leading-relaxed">
                <p>
                  De peste un deceniu, tratăm fiecare proiect cu aceeași seriozitate și implicare ca și cum ar fi pentru propria noastră casă.
                </p>
                <p>
                  Credem că un gard sau o poartă nu sunt doar elemente funcționale, ci și <strong>expresii ale personalității și stilului</strong> fiecărui client.
                </p>

                {/* Values Highlights */}
                <div className="grid grid-cols-3 gap-3 pt-6">
                  {[
                    { label: 'Siguranță', icon: Shield, color: 'from-blue-400 to-blue-600' },
                    { label: 'Durabilitate', icon: Zap, color: 'from-purple-400 to-purple-600' },
                    { label: 'Eleganță', icon: Sparkles, color: 'from-yellow-400 to-yellow-600' },
                  ].map((value, i) => {
                    const ValueIcon = value.icon
                    return (
                      <div key={i} className="text-center p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
                        <div className={`w-10 h-10 bg-gradient-to-br ${value.color} rounded-xl flex items-center justify-center mx-auto mb-2`}>
                          <ValueIcon className="w-5 h-5 text-white" />
                        </div>
                        <div className="text-sm font-bold text-gray-900">{value.label}</div>
                      </div>
                    )
                  })}
                </div>

                <div className="pt-4 border-t-2 border-yellow-200">
                  <p className="text-base font-semibold text-gray-900">
                    Aceste valori definesc brandul <strong className="text-gradient">XMET</strong>.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Values Grid with Enhanced Design */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-12 sm:mb-16"
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-8">
            De Ce Să Alegi <span className="text-gradient">XMET</span>?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Experiență de 14 Ani',
                description: 'De la 2011, perfecționăm meșteșugul și procesele de producție pentru cele mai înalte standarde',
                icon: Award,
                color: 'from-purple-400 to-purple-600',
                bgColor: 'from-purple-50 to-purple-100',
              },
              {
                title: 'Pasiune pentru Calitate',
                description: 'Fiecare detaliu contează, fiecare proiect este tratat cu dedicare și profesionalism total',
                icon: Heart,
                color: 'from-red-400 to-red-600',
                bgColor: 'from-red-50 to-red-100',
              },
              {
                title: 'Acoperire Națională',
                description: 'De la Arad până în toată România, suntem aproape de tine oriunde ai fi',
                icon: MapPin,
                color: 'from-green-400 to-green-600',
                bgColor: 'from-green-50 to-green-100',
              },
            ].map((value, index) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.15 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className={`glass-morphism rounded-2xl p-6 sm:p-8 hover:shadow-2xl transition-all duration-300 bg-gradient-to-br ${value.bgColor}`}
                >
                  <div className={`w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center mb-4 shadow-lg`}>
                    <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                  </div>
                  <h4 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">{value.title}</h4>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{value.description}</p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center"
        >
          <div className="glass-morphism rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-yellow-50 via-white to-blue-50 border-2 border-yellow-100">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 mb-4">
              Hai să Creăm Ceva Special Împreună
            </h3>
            <p className="text-base sm:text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
              Fie că vrei un gard elegant pentru casa ta sau o poartă impresionantă pentru afacerea ta, suntem aici să te ajutăm.
            </p>
            <a href="#contact">
              <Button size="xl" className="group shadow-2xl">
                Solicită Ofertă Gratuită
                <Target className="ml-2 w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default AboutSection
