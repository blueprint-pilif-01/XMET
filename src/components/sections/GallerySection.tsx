import { useState, useCallback, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, X, ChevronDown, ChevronUp } from 'lucide-react'

interface GalleryImage {
  src: string
  alt: string
}

const images: GalleryImage[] = [
  {
    src: '/20250320095352_DSC08199-Edit.jpg',
    alt: 'Poartă pietonală premium cu mâner inox - design modern',
  },
  {
    src: '/20250320095407_DSC08231-Edit.jpg',
    alt: 'Ansamblu complet gard și poartă auto culisantă',
  },
  {
    src: '/20250318163807_4V9A2190_lq.jpg',
    alt: 'Gard orizontal efect lemn cu stâlpi de piatră',
  },
  {
    src: '/20250320093349_Kerites-udvarhely-18-ps.jpg',
    alt: 'Proprietate completă cu gard orizontal efect lemn',
  },
  {
    src: '/20250318155250_4V9A2599.jpg',
    alt: 'Gard orizontal antracit cu accente albe',
  },
  {
    src: '/20250320092732_IMG_6408.jpg',
    alt: 'Gard orizontal efect lemn cu amenajare peisagistică',
  },
  {
    src: '/IMG_4085.jpg',
    alt: 'Poartă auto batantă cu poartă pietonală încastrată',
  },
  {
    src: '/20250318155327_4V9A2604.jpg',
    alt: 'Detaliu mâner inox pe poartă pietonală',
  },
  {
    src: '/20250320100259_P1199590.jpg',
    alt: 'Ansamblu gard și poartă verde închis',
  },
  {
    src: '/20250318174743_4V9A1450-Edit_lq.jpg',
    alt: 'Poartă pietonală maro cu mâner premium',
  },
  {
    src: '/IMG_3928.jpg',
    alt: 'Gard orizontal antracit cu stâlpi albi',
  },
  {
    src: '/20250320092930_5T0A3870-Edit.jpg',
    alt: 'Gard orizontal efect lemn - detaliu calitate',
  },
  {
    src: '/hero.png',
    alt: 'Gard și poartă din aluminiu XMET',
  },
  {
    src: '/20250318150443_z3.jpg',
    alt: 'Poartă auto culisantă verticală verde',
  },
  {
    src: '/IMG_3929.jpg',
    alt: 'Gard orizontal romboid cu poartă pietonală',
  },
  {
    src: '/20250318164236_DSC01438.jpg',
    alt: 'Gard efect lemn cu stâlpi din piatră naturală',
  },
  {
    src: '/realizare1.png',
    alt: 'Gard orizontal premium',
  },
  {
    src: '/realizare2.png',
    alt: 'Poartă auto culisantă',
  },
  {
    src: '/realizare3.png',
    alt: 'Gard vertical modern',
  },
  {
    src: '/realizare4.jpg',
    alt: 'Complex rezidențial - gard și poartă',
  },
  {
    src: '/realizare5.png',
    alt: 'Vilă premium - soluție completă',
  },
  {
    src: '/realizare6.png',
    alt: 'Poartă pietonală design',
  },
  {
    src: '/20250318150210_z1.jpg',
    alt: 'Poartă pietonală verticală verde',
  },
  {
    src: '/20250320094932_Screenshot-2025-03-20-094904.png',
    alt: 'Poartă auto culisantă antracit',
  },
  {
    src: '/IMG_3574.jpg',
    alt: 'Gard vertical antracit cu stâlpi decorativi',
  },
  {
    src: '/IMG_4099.jpg',
    alt: 'Gard romboid cu poartă pietonală și poartă auto',
  },
  {
    src: '/IMG_4102.jpg',
    alt: 'Gard romboid antracit - vedere laterală',
  },
  {
    src: '/IMG_4295.jpg',
    alt: 'Poartă pietonală cu adresă integrată',
  },
  {
    src: '/IMG_4303.jpg',
    alt: 'Poartă auto culisantă neagră - vilă modernă',
  },
  {
    src: '/WhatsApp Image 2026-03-16 at 18.15.39.jpeg',
    alt: 'Poartă pietonală antracit cu mâner inox',
  },
  {
    src: '/WhatsApp Image 2026-03-17 at 08.16.49.jpeg',
    alt: 'Poartă auto batantă antracit',
  },
  {
    src: '/WhatsApp Image 2026-03-17 at 08.16.50.jpeg',
    alt: 'Ansamblu complet gard și poartă cu stâlpi decorativi',
  },
]

const COLLAPSED_HEIGHT = 900
const MOBILE_BATCH_SIZE = 5

const GallerySection = () => {
  const [showAll, setShowAll] = useState(false)
  const [mobileVisibleCount, setMobileVisibleCount] = useState(MOBILE_BATCH_SIZE)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const [gridHeight, setGridHeight] = useState(0)

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 639px)').matches : false
  )

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)')
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  const isCollapsible = gridHeight > COLLAPSED_HEIGHT
  const mobileHasMore = mobileVisibleCount < images.length
  const visibleImages = isMobile ? images.slice(0, mobileVisibleCount) : images

  useEffect(() => {
    if (!gridRef.current) return
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setGridHeight(entry.contentRect.height)
      }
    })
    observer.observe(gridRef.current)
    return () => observer.disconnect()
  }, [])

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index)
    document.body.style.overflow = 'hidden'
  }, [])

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null)
    document.body.style.overflow = ''
  }, [])

  const goNext = useCallback(() => {
    setLightboxIndex((prev) => (prev !== null ? (prev + 1) % images.length : null))
  }, [])

  const goPrev = useCallback(() => {
    setLightboxIndex((prev) => (prev !== null ? (prev - 1 + images.length) % images.length : null))
  }, [])

  useEffect(() => {
    if (lightboxIndex === null) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowRight') goNext()
      if (e.key === 'ArrowLeft') goPrev()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [lightboxIndex, closeLightbox, goNext, goPrev])

  const handleCollapse = () => {
    setShowAll(false)
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section ref={sectionRef} id="gallery" className="py-16 sm:py-20 lg:py-28 bg-gradient-to-b from-white via-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center mb-12 sm:mb-16 lg:mb-20"
        >
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-yellow-400 to-yellow-600 mx-auto mb-6 rounded-full"
          />
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-black text-gray-900 mb-4 sm:mb-6">
            Proiectele{' '}
            <span className="text-gradient">
              Noastre
            </span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Fiecare lucrare este realizată cu atenție la detalii.
            Descoperă varietatea proiectelor noastre.
          </p>
        </motion.div>

        {/* Masonry Columns */}
        <div className="relative">
          {/* Desktop: height-based collapse */}
          {!isMobile && (
            <>
              <div
                className="overflow-hidden transition-[max-height] duration-700 ease-in-out"
                style={{
                  maxHeight: showAll ? `${gridHeight}px` : `${COLLAPSED_HEIGHT}px`,
                }}
              >
                <div
                  ref={gridRef}
                  className="columns-2 lg:columns-3 xl:columns-4 gap-3 sm:gap-4"
                >
                  {images.map((image, index) => (
                    <motion.div
                      key={image.src}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-30px' }}
                      transition={{
                        duration: 0.6,
                        delay: Math.min(index * 0.05, 0.4),
                        ease: [0.25, 0.1, 0.25, 1],
                      }}
                      className="group relative overflow-hidden rounded-xl cursor-pointer mb-3 sm:mb-4 break-inside-avoid"
                      onClick={() => openLightbox(index)}
                    >
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="w-full h-auto block transition-all duration-700 ease-out group-hover:scale-105"
                        loading={index < 8 ? 'eager' : 'lazy'}
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-500" />
                    </motion.div>
                  ))}
                </div>
              </div>

              {!showAll && isCollapsible && (
                <div className="absolute bottom-0 left-0 right-0 h-52 bg-gradient-to-t from-gray-50 via-gray-50/90 to-transparent pointer-events-none" />
              )}
            </>
          )}

          {/* Mobile: count-based pagination */}
          {isMobile && (
            <div className="flex flex-col gap-3">
              {visibleImages.map((image, index) => (
                <motion.div
                  key={image.src}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: index >= mobileVisibleCount - MOBILE_BATCH_SIZE ? (index - (mobileVisibleCount - MOBILE_BATCH_SIZE)) * 0.08 : 0,
                    ease: [0.25, 0.1, 0.25, 1],
                  }}
                  className="group relative overflow-hidden rounded-xl cursor-pointer"
                  onClick={() => openLightbox(index)}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-auto block"
                    loading={index < 5 ? 'eager' : 'lazy'}
                  />
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Buttons */}
        {/* Desktop: show all / show less */}
        {!isMobile && isCollapsible && (
          <div className="flex justify-center mt-8 sm:mt-10">
            {!showAll ? (
              <button
                onClick={() => setShowAll(true)}
                className="group relative z-10 flex items-center gap-2 px-8 py-3.5 bg-yellow-500 hover:bg-yellow-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                Vezi toate proiectele ({images.length})
                <ChevronDown className="w-5 h-5 transition-transform duration-300 group-hover:translate-y-0.5" />
              </button>
            ) : (
              <button
                onClick={handleCollapse}
                className="group flex items-center gap-2 px-8 py-3.5 bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                Arată mai puțin
                <ChevronUp className="w-5 h-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
              </button>
            )}
          </div>
        )}

        {/* Mobile: load more */}
        {isMobile && mobileHasMore && (
          <div className="flex justify-center mt-6">
            <button
              onClick={() => setMobileVisibleCount(prev => Math.min(prev + MOBILE_BATCH_SIZE, images.length))}
              className="group flex items-center gap-2 px-8 py-3.5 bg-yellow-500 hover:bg-yellow-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95"
            >
              Vezi mai mult ({images.length - mobileVisibleCount} rămase)
              <ChevronDown className="w-5 h-5 transition-transform duration-300 group-hover:translate-y-0.5" />
            </button>
          </div>
        )}

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="mt-16 sm:mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8"
        >
          {[
            { value: '10+', label: 'Ani Experiență' },
            { value: '500+', label: 'Proiecte Finalizate' },
            { value: '100%', label: 'Clienți Mulțumiți' },
            { value: '24/7', label: 'Suport Client' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-yellow-500 mb-2">
                {stat.value}
              </div>
              <div className="text-sm sm:text-base text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-xl flex items-center justify-center"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
          >
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all duration-200 hover:scale-110 hover:rotate-90"
              aria-label="Închide"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Counter */}
            <div className="absolute top-5 left-1/2 -translate-x-1/2 text-white/60 text-sm font-medium z-50">
              {lightboxIndex + 1} / {images.length}
            </div>

            {/* Previous button */}
            <button
              onClick={(e) => {
                e.stopPropagation()
                goPrev()
              }}
              className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-50 w-12 h-12 sm:w-14 sm:h-14 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all duration-200 hover:scale-110"
              aria-label="Poza anterioară"
            >
              <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7" />
            </button>

            {/* Next button */}
            <button
              onClick={(e) => {
                e.stopPropagation()
                goNext()
              }}
              className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-50 w-12 h-12 sm:w-14 sm:h-14 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all duration-200 hover:scale-110"
              aria-label="Poza următoare"
            >
              <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7" />
            </button>

            {/* Image */}
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className="relative max-w-[90vw] max-h-[85vh] flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={images[lightboxIndex].src}
                alt={images[lightboxIndex].alt}
                className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
              />
            </motion.div>

          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default GallerySection
