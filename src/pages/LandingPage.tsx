import HeroSection from '../components/sections/HeroSection'
import GallerySection from '../components/sections/GallerySection'
import ProcessSection from '../components/sections/ProcessSection'
import AboutSection from '../components/sections/AboutSection'
import TestimonialsSection from '../components/sections/TestimonialsSection'
import CTASection from '../components/sections/CTASection'
import Footer from '../components/Footer'

const LandingPage = () => {
  return (
    <main className="overflow-hidden">
      <HeroSection />
      <AboutSection />
      <GallerySection />
      <ProcessSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </main>
  )
}

export default LandingPage
