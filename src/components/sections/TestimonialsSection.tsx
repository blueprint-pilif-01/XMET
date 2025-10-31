import { motion } from 'framer-motion'
import { Star, Quote, Play } from 'lucide-react'
import { useState } from 'react'

const testimonials = [
  {
    id: 1,
    name: 'Valentin Bernic',
    location: '',
    rating: 5,
    text: 'Sunt foarte satisfăcut pentru comandă. Operatorii sunt foarte receptivi. Am solicitat să fie trimisă mai târziu comanda și operatorul a anunțat firma de curierat.',
    date: '2024',
    videoUrl: null,
  },
  {
    id: 2,
    name: 'ReviCont HR',
    location: '',
    rating: 5,
    text: 'Sunt foarte serioși și implicați pentru satisfacerea clientului iar produsele sunt de calitate foarte bună (am luat poartă de aluminiu). Răspund la telefon și dau indicații ajutând la montarea porții chiar dacă nu este în responsabilitatea lor. Recomand cu toată încrederea.',
    date: '2024',
    videoUrl: null,
  },
  {
    id: 3,
    name: 'Cristiana',
    location: '',
    rating: 5,
    text: 'Am lucrat cu XMET pentru câteva confecții metalice și experiența a fost excelentă. Totul a fost făcut la timp și cu atenție la detalii. Se vede clar că pun pasiune în ceea ce fac. Recomand cu drag!',
    date: '2024',
    videoUrl: null,
  },
]

const TestimonialsSection = () => {
  const [, setActiveVideo] = useState<number | null>(null)

  return (
    <section id="testimonials" className="py-12 sm:py-16 lg:py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden" aria-label="Testimoniale clienți XMET - recenzii și evaluări">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, filter: "blur(5px)" }}
          whileInView={{ opacity: 1, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ willChange: "opacity, filter" }}
          className="text-center mb-8 sm:mb-12 lg:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-3 sm:mb-4">
            Povești de <span className="text-gradient">Succes</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Citește ce spun clienții noștri. Peste 500 de case transformate în toată țara.
          </p>
        </motion.div>

        {/* Featured Video Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-12 sm:mb-16 lg:mb-20 max-w-5xl mx-auto"
        >
          <div className="text-center mb-6 sm:mb-8">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
              Ascultă Povestea Clienților <span className="text-gradient">Noștri</span>
            </h3>
            <p className="text-base sm:text-lg text-gray-600">
              Experiențe reale de la clienți mulțumiți
            </p>
          </div>

          <div className="glass-morphism rounded-3xl overflow-hidden border-2 border-yellow-100 shadow-2xl hover:shadow-3xl transition-all duration-300">
            <div className="relative aspect-video">
              <video 
                className="w-full h-full object-cover"
                controls
                poster="/hero.png"
                preload="metadata"
                aria-label="Testimonial video de la clienți mulțumiți XMET"
              >
                <source src="/testimonial.mov" type="video/quicktime" />
                <source src="/testimonial.mov" type="video/mp4" />
                <track kind="captions" src="/captions.vtt" srcLang="ro" label="Română" default />
                Browser-ul dumneavoastră nu suportă elementul video.
              </video>
              
              {/* Play button overlay for better UX */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <motion.div
                  initial={{ opacity: 0.8 }}
                  animate={{ opacity: 0 }}
                  transition={{ delay: 2, duration: 1 }}
                  className="w-20 h-20 sm:w-28 sm:h-28 bg-yellow-500/90 rounded-full flex items-center justify-center mx-auto shadow-2xl"
                >
                  <Play className="w-10 h-10 sm:w-14 sm:h-14 text-white ml-1" />
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-8 sm:mb-12">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, filter: "blur(5px)" }}
              whileInView={{ opacity: 1, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: index * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
              style={{ willChange: "opacity, filter" }}
              className="glass-morphism rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 hover:shadow-2xl transition-all duration-300 relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-4 right-4 sm:top-6 sm:right-6 opacity-10">
                <Quote className="w-12 h-12 sm:w-16 sm:h-16 text-yellow-500" />
              </div>

              <div className="relative z-10">
                {/* Rating */}
                <div className="flex items-center gap-1 mb-3 sm:mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-gray-700 leading-relaxed mb-4 sm:mb-6 text-sm sm:text-base lg:text-lg">
                  "{testimonial.text}"
                </p>

                {/* Author Info */}
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <div className="font-bold text-gray-900 text-sm sm:text-base truncate">{testimonial.name}</div>
                    {testimonial.location && <div className="text-xs sm:text-sm text-gray-500 truncate">{testimonial.location}</div>}
                  </div>
                  <div className="text-xs text-gray-400 whitespace-nowrap">{testimonial.date}</div>
                </div>

                {/* Video Testimonial Button */}
                {testimonial.videoUrl && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveVideo(testimonial.id)}
                    className="mt-3 sm:mt-4 flex items-center gap-2 text-yellow-600 hover:text-yellow-700 font-medium text-xs sm:text-sm"
                  >
                    <Play className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span>Vezi Testimonial Video</span>
                  </motion.button>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Overall Rating Card */}
        <motion.div
          initial={{ opacity: 0, filter: "blur(5px)" }}
          whileInView={{ opacity: 1, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ willChange: "opacity, filter" }}
          className="glass-morphism rounded-2xl p-12 max-w-3xl mx-auto text-center"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-8 h-8 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <div className="text-5xl font-black text-gray-900 mb-2">5.0 / 5.0</div>
          <p className="text-xl text-gray-600 mb-4">
            Rating mediu bazat pe 500+ recenzii
          </p>
          <div className="flex items-center justify-center gap-8 text-sm text-gray-500">
            <div>
              <div className="text-2xl font-bold text-yellow-500">100%</div>
              <div>Recomandări</div>
            </div>
            <div className="w-px h-12 bg-gray-300" />
            <div>
              <div className="text-2xl font-bold text-yellow-500">500+</div>
              <div>Clienți Fericiți</div>
            </div>
            <div className="w-px h-12 bg-gray-300" />
            <div>
              <div className="text-2xl font-bold text-yellow-500">10+</div>
              <div>Ani Experiență</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default TestimonialsSection

