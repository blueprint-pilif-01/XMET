import { Link } from 'react-router-dom'
import { Facebook, Instagram, Mail, Phone, Heart, Building2, Hash } from 'lucide-react'
import { motion } from 'framer-motion'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Logo & Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-3xl font-black">
                <span className="text-yellow-400">X</span>
                <span className="text-white">MET</span>
              </span>
            </div>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Garduri și porți din aluminiu premium. Calitate superioară, design modern și montaj profesional. 
              Peste 10 ani de experiență și 500+ clienți mulțumiți.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 hover:bg-yellow-500 rounded-full flex items-center justify-center transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 hover:bg-yellow-500 rounded-full flex items-center justify-center transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Link-uri Rapide</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-yellow-400 transition-colors">
                  Acasă
                </Link>
              </li>
              <li>
                <Link to="/configurator" className="text-gray-400 hover:text-yellow-400 transition-colors">
                  Configurator
                </Link>
              </li>
              <li>
                <a href="#gallery" className="text-gray-400 hover:text-yellow-400 transition-colors">
                  Galerie
                </a>
              </li>
              <li>
                <a href="#process" className="text-gray-400 hover:text-yellow-400 transition-colors">
                  Proces
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-400">
                <Building2 className="w-4 h-4" />
                <span>SC CESANDY M-GROUP SRL</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <Hash className="w-4 h-4" />
                <span>RO28995436</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <Phone className="w-4 h-4" />
                <a href="tel:+40758415142" className="hover:text-yellow-400 transition-colors">0758415142</a>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <Mail className="w-4 h-4" />
                <a href="mailto:comenzi@xmet.ro" className="hover:text-yellow-400 transition-colors">comenzi@xmet.ro</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
            {/* Copyright */}
            <p className="text-gray-400">
              © {new Date().getFullYear()} XMET. Toate drepturile rezervate.
            </p>
            
            {/* Credits */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex items-center gap-2 text-gray-500"
            >
              <span>Created with</span>
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="inline-block"
              >
                <Heart className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              </motion.div>
              <span>by</span>
              <a
                href="https://blueprintstudio.works"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-yellow-400 hover:text-yellow-300 transition-colors"
              >
                Blueprint Studio Works
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
