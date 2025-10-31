import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useState } from 'react'

interface Props {
  formData: any
  updateFormData: (field: string, value: any) => void
}

const colors = [
  {
    id: 'antracit',
    name: 'Antracit',
    hex: '#374151',
    description: 'Gri închis elegant',
  },
  {
    id: 'negru',
    name: 'Negru',
    hex: '#1F2937',
    description: 'Clasic și modern',
  },
  {
    id: 'alb',
    name: 'Alb',
    hex: '#F3F4F6',
    description: 'Luminos și curat',
  },
  {
    id: 'maro',
    name: 'Maro',
    hex: '#92400E',
    description: 'Cald și natural',
  },
  {
    id: 'verde',
    name: 'Verde',
    hex: '#065F46',
    description: 'Armonios cu natura',
  },
  {
    id: 'gri',
    name: 'Gri',
    hex: '#6B7280',
    description: 'Neutru și versatil',
  },
]

const ColorSelection = ({ formData, updateFormData }: Props) => {
  const [hoveredColor, setHoveredColor] = useState<string | null>(null)

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-900 mb-2">Selectează Culoarea</h2>
      <p className="text-gray-600 mb-8">Alege culoarea care se potrivește cel mai bine stilului tău</p>

      {/* Preview Section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="mb-12 rounded-2xl overflow-hidden shadow-2xl"
        style={{
          background: `linear-gradient(135deg, ${
            colors.find(c => c.id === (hoveredColor || formData.color))?.hex || '#9CA3AF'
          } 0%, ${
            colors.find(c => c.id === (hoveredColor || formData.color))?.hex || '#9CA3AF'
          }dd 100%)`,
        }}
      >
        <div className="aspect-[16/9] flex items-center justify-center p-12">
          <div className="text-center">
            <div className="text-white text-2xl font-bold mb-2">
              {colors.find(c => c.id === (hoveredColor || formData.color))?.name || 'Selectează o culoare'}
            </div>
            <div className="text-white/80">
              {colors.find(c => c.id === (hoveredColor || formData.color))?.description}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Color Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {colors.map((color, index) => (
          <motion.button
            key={color.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => updateFormData('color', color.id)}
            onMouseEnter={() => setHoveredColor(color.id)}
            onMouseLeave={() => setHoveredColor(null)}
            className={`relative p-6 rounded-2xl border-2 transition-all duration-300 group hover:scale-105 ${
              formData.color === color.id
                ? 'border-yellow-500 shadow-lg'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            {/* Selected Indicator */}
            {formData.color === color.id && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center shadow-lg z-10"
              >
                <Check className="w-5 h-5 text-white" />
              </motion.div>
            )}

            {/* Color Swatch */}
            <div className="flex flex-col items-center">
              <div
                className="w-20 h-20 rounded-xl mb-4 shadow-lg border-2 border-white"
                style={{ backgroundColor: color.hex }}
              />
              
              {/* Color Info */}
              <h3 className="text-lg font-bold text-gray-900 mb-1">{color.name}</h3>
              <p className="text-sm text-gray-600 text-center">{color.description}</p>
            </div>

            {/* Hover Effect */}
            <div className={`mt-3 text-xs font-medium transition-colors ${
              formData.color === color.id ? 'text-yellow-600' : 'text-gray-400 group-hover:text-yellow-500'
            }`}>
              {formData.color === color.id ? '✓ Selectat' : 'Selectează'}
            </div>
          </motion.button>
        ))}
      </div>

      {/* Custom Color Note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-4 text-center"
      >
        <p className="text-sm text-blue-900">
          <strong>Culori personalizate:</strong> Avem disponibile și alte culori RAL. Contactează-ne pentru detalii.
        </p>
      </motion.div>
    </div>
  )
}

export default ColorSelection

