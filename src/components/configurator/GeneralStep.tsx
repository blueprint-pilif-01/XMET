import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { RAL_COLORS, getRalColorById } from '../../data/ralColors'

interface Props {
  formData: any
  updateFormData: (field: string, value: any) => void
}

const getTextColorClass = (hex: string) => {
  const cleanedHex = hex.replace('#', '')
  const r = parseInt(cleanedHex.substring(0, 2), 16)
  const g = parseInt(cleanedHex.substring(2, 4), 16)
  const b = parseInt(cleanedHex.substring(4, 6), 16)
  const brightness = (r * 299 + g * 587 + b * 114) / 1000
  return brightness > 150 ? 'text-gray-900' : 'text-white'
}

const isLightColor = (hex: string) => {
  const cleanedHex = hex.replace('#', '')
  const r = parseInt(cleanedHex.substring(0, 2), 16)
  const g = parseInt(cleanedHex.substring(2, 4), 16)
  const b = parseInt(cleanedHex.substring(4, 6), 16)
  const brightness = (r * 299 + g * 587 + b * 114) / 1000
  return brightness > 200
}

const GeneralStep = ({ formData, updateFormData }: Props) => {
  const selectedColor = getRalColorById(formData.general.color) || null

  const handleColorSelect = (colorId: string) => {
    updateFormData('general', {
      ...formData.general,
      color: colorId,
    })
  }

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-900 mb-2">Alege Culoarea RAL</h2>
      <p className="text-gray-600 mb-8">
        Selectează nuanța preferată pentru lamelele și structura proiectului tău XMET. Toate culorile sunt disponibile în finisaj premium.
      </p>

      {/* Preview Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-10"
      >
        {(() => {
          const light = selectedColor ? isLightColor(selectedColor.hex) : false
          return (
            <div
              className={`rounded-3xl p-8 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden ${light ? 'border border-gray-200' : ''}`}
              style={{
                background: selectedColor
                  ? `linear-gradient(135deg, ${selectedColor.hex} 0%, ${selectedColor.hex}cc 100%)`
                  : 'linear-gradient(135deg, #1f2937 0%, #111827 100%)',
              }}
            >
              <div className="absolute inset-0 bg-white/10 mix-blend-overlay pointer-events-none" />
              <div className="relative">
                <span className={`uppercase tracking-[0.3em] text-xs sm:text-sm block mb-4 ${light ? 'text-gray-500' : 'text-white/70'}`}>Culoare selectată</span>
                <h3 className={`text-3xl sm:text-4xl lg:text-5xl font-black mb-3 ${light ? 'text-gray-900' : 'text-white'}`}>
                  {selectedColor ? (selectedColor.code || selectedColor.name) : 'Alege o culoare din paletă'}
                </h3>
                <p className={`text-base sm:text-lg max-w-2xl ${light ? 'text-gray-600' : 'text-white/80'}`}>
                  {selectedColor
                    ? selectedColor.code
                      ? `Nuanță: ${selectedColor.name}. Perfectă pentru un aspect elegant și rezistent în timp.`
                      : 'Perfectă pentru un aspect elegant și rezistent în timp.'
                    : 'Toate culorile sunt tratate pentru exterior, rezistente la UV și intemperii.'}
                </p>
              </div>
            </div>
          )
        })()}
      </motion.div>

      {/* Color Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
        {RAL_COLORS.map((color, index) => {
          const isSelected = formData.general.color === color.id
          const textColorClass = getTextColorClass(color.hex)

          return (
            <motion.button
              key={color.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * index }}
              onClick={() => handleColorSelect(color.id)}
              className={`relative flex flex-col items-center justify-center h-20 sm:h-24 rounded-full shadow-md transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-offset-2 focus-visible:ring-yellow-400 ${
                isSelected
                  ? 'ring-4 ring-offset-4 ring-blue-400 ring-offset-white scale-105 shadow-xl'
                  : 'hover:scale-[1.03] hover:shadow-lg'
              } ${isLightColor(color.hex) ? 'border-2 border-gray-300' : ''}`}
              style={{ backgroundColor: color.hex }}
              type="button"
            >
              {isSelected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center shadow-lg"
                >
                  <Check className="w-4 h-4 text-white" />
                </motion.div>
              )}
              {color.code && (
                <span className={`text-xs sm:text-sm font-semibold uppercase tracking-widest ${textColorClass} opacity-90`}>
                  {color.code}
                </span>
              )}
              <span className={`text-sm sm:text-base font-bold ${color.code ? 'mt-1' : ''} ${textColorClass}`}>
                {color.name}
              </span>
            </motion.button>
          )
        })}
      </div>

    </div>
  )
}

export default GeneralStep
