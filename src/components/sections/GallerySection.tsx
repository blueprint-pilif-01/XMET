import { motion } from 'framer-motion'

const projects = [
  {
    id: 1,
    title: 'Gard Orizontal Premium',
    type: 'Gard Orizontal',
    location: 'București',
    image: '/realizare1.png',
  },
  {
    id: 2,
    title: 'Poartă Auto Culisantă',
    type: 'Poartă Auto',
    location: 'Cluj-Napoca',
    image: '/realizare2.png',
  },
  {
    id: 3,
    title: 'Gard Vertical Modern',
    type: 'Gard Vertical',
    location: 'Timișoara',
    image: '/realizare3.png',
  },
  {
    id: 4,
    title: 'Complex Rezidențial',
    type: 'Gard + Poartă',
    location: 'Brașov',
    image: '/realizare4.jpg',
  },
  {
    id: 5,
    title: 'Vilă Premium',
    type: 'Soluție Completă',
    location: 'Sibiu',
    image: '/realizare5.png',
  },
  {
    id: 6,
    title: 'Poartă Pietonală Design',
    type: 'Poartă Pietonală',
    location: 'Iași',
    image: '/realizare6.png',
  },
]

const GallerySection = () => {

  return (
    <section id="gallery" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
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
            Realizările <span className="text-gradient">Noastre</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Peste 500 de clienți mulțumiți în toată țara. Fiecare proiect este unic, 
            creat special pentru nevoile tale.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, filter: "blur(5px)" }}
              whileInView={{ opacity: 1, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: index * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
              style={{ willChange: "opacity, filter" }}
              className="group relative overflow-hidden rounded-xl sm:rounded-2xl glass-morphism hover:shadow-2xl hover:scale-105 hover:-translate-y-2 hover:ring-2 hover:ring-yellow-400/30 hover:ring-offset-2 transition-all duration-500 ease-out"
            >
              <div className="aspect-[4/3] relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={`${project.title} - ${project.type} în ${project.location} | XMET Garduri Aluminiu`}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ease-out group-hover:brightness-110 group-hover:contrast-105 ${
                    project.id === 1 || project.id === 2 || project.id === 6 
                      ? 'scale-150 group-hover:scale-140' 
                      : 'scale-125 group-hover:scale-115'
                  }`}
                  loading="lazy"
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, filter: "blur(5px)" }}
          whileInView={{ opacity: 1, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ willChange: "opacity, filter" }}
          className="mt-8 sm:mt-12 lg:mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8"
        >
          <div className="text-center">
            <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-yellow-500 mb-1 sm:mb-2">10+</div>
            <div className="text-xs sm:text-sm text-gray-600 font-medium">Ani Experiență</div>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-yellow-500 mb-1 sm:mb-2">500+</div>
            <div className="text-xs sm:text-sm text-gray-600 font-medium">Proiecte Finalizate</div>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-yellow-500 mb-1 sm:mb-2">100%</div>
            <div className="text-xs sm:text-sm text-gray-600 font-medium">Clienți Mulțumiți</div>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-yellow-500 mb-1 sm:mb-2">24/7</div>
            <div className="text-xs sm:text-sm text-gray-600 font-medium">Suport Client</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default GallerySection

