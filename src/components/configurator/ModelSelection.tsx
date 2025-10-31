import { motion } from 'framer-motion'
import { Check, AlignJustify, AlignVerticalJustifyCenter, Grid3x3, Grid2x2 } from 'lucide-react'

interface Props {
  formData: any
  updateFormData: (field: string, value: any) => void
}

const models = [
  {
    id: 'orizontal',
    name: 'Orizontal',
    description: 'Design modern cu lamele orizontale',
    icon: AlignJustify,
  },
  {
    id: 'vertical',
    name: 'Vertical',
    description: 'Stil clasic cu lamele verticale',
    icon: AlignVerticalJustifyCenter,
  },
  {
    id: 'mixt',
    name: 'Mixt',
    description: 'Combinație elegantă',
    icon: Grid3x3,
  },
  {
    id: 'perforat',
    name: 'Perforat',
    description: 'Design modern cu perforații',
    icon: Grid2x2,
  },
]

const ModelSelection = ({ formData, updateFormData }: Props) => {
  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-900 mb-2">Selectează Modelul</h2>
      <p className="text-gray-600 mb-8">Alege designul care se potrivește cel mai bine proprietății tale</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {models.map((model, index) => {
          const Icon = model.icon
          return (
            <motion.button
              key={model.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => updateFormData('model', model.id)}
              className={`relative p-6 rounded-2xl border-2 transition-all duration-300 text-left group hover:scale-105 ${
                formData.model === model.id
                  ? 'border-yellow-500 bg-yellow-50 shadow-lg'
                  : 'border-gray-200 hover:border-yellow-300 hover:shadow-md'
              }`}
            >
              {/* Selected Indicator */}
              {formData.model === model.id && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-4 right-4 w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center"
                >
                  <Check className="w-5 h-5 text-white" />
                </motion.div>
              )}

              {/* Model Icon */}
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl flex items-center justify-center mb-4">
                <Icon className="w-10 h-10 text-white" />
              </div>

              {/* Model Info */}
              <h3 className="text-xl font-bold text-gray-900 mb-2">{model.name}</h3>
              <p className="text-gray-600">{model.description}</p>

              {/* Hover Effect */}
              <div className={`mt-4 text-sm font-medium transition-colors flex items-center gap-2 ${
                formData.model === model.id ? 'text-yellow-600' : 'text-gray-400 group-hover:text-yellow-500'
              }`}>
                {formData.model === model.id && <Check className="w-4 h-4" />}
                {formData.model === model.id ? 'Selectat' : 'Selectează acest model'}
              </div>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

export default ModelSelection

