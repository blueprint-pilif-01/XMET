import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { Label } from '../ui/label'
import { RadioGroup, RadioGroupItem } from '../ui/radio-group'

interface Props {
  formData: any
  updateFormData: (field: string, value: any) => void
}

const lamellaTypes = {
  rectangulara: [
    { id: '80mm', name: '80mm', width: 80 },
    { id: '100mm', name: '100mm', width: 100 },
    { id: '150mm', name: '150mm', width: 150 },
    { id: '230mm', name: '230mm', width: 230 },
  ],
  romboid: [
    { id: '80mm', name: '80mm', width: 80 },
    { id: '100mm', name: '100mm', width: 100 },
    { id: '185mm', name: '185mm', width: 185 },
  ],
}

const lamellaShapes = [
  {
    id: 'rectangulara',
    name: 'Lamelă Rectangulară',
    description: 'Design clasic cu lamele dreptunghiulare',
    image: '/lamela rectangulara.png',
    accentGlow: 'from-yellow-400 via-yellow-200 to-white',
    ringClass: 'ring-yellow-400/60',
    highlight: 'text-yellow-600',
    hoverHighlight: 'group-hover:text-yellow-500',
    cardBg: 'bg-yellow-50',
    selectedBg: 'from-yellow-200/70 via-yellow-100/80 to-white',
  },
  {
    id: 'romboid',
    name: 'Lamelă Romboid',
    description: 'Design modern cu lamele în formă de romb',
    image: '/lamela romboid pictograma.png',
    accentGlow: 'from-blue-400 via-blue-200 to-white',
    ringClass: 'ring-blue-400/60',
    highlight: 'text-blue-600',
    hoverHighlight: 'group-hover:text-blue-500',
    cardBg: 'bg-blue-50',
    selectedBg: 'from-blue-200/70 via-blue-100/80 to-white',
  },
]

const LamellaTypeStep = ({ formData, updateFormData }: Props) => {
  const updateLamella = (field: string, value: any) => {
    updateFormData('lamella', {
      ...formData.lamella,
      [field]: value,
    })
  }

  const selectedShape = formData.lamella?.shape || 'rectangulara'
  const availableSizes = lamellaTypes[selectedShape as keyof typeof lamellaTypes] || lamellaTypes.rectangulara

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-900 mb-2">Tip Lamelă</h2>
      <p className="text-gray-600 mb-8">Alege forma și dimensiunea lamelelor pentru proiectul tău</p>

      <div className="space-y-8">
        {/* Shape Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Label className="text-lg font-semibold mb-4 block">Formă Lamelă</Label>
          <div className="grid md:grid-cols-2 gap-6">
            {lamellaShapes.map((shape, index) => {
              const isSelected = selectedShape === shape.id
              return (
                <motion.button
                  key={shape.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.1 }}
                  onClick={() => {
                    // Update both shape and size in one call
                    updateFormData('lamella', {
                      ...formData.lamella,
                      shape: shape.id,
                      size: lamellaTypes[shape.id as keyof typeof lamellaTypes][0].id,
                    })
                  }}
                  className={`relative flex flex-col h-full p-6 rounded-2xl border-2 transition-all duration-300 text-left group hover:scale-[1.02] ${
                    isSelected
                      ? `border-transparent shadow-xl bg-gradient-to-br ${shape.selectedBg} ring-4 ring-offset-2 ring-offset-white ${shape.ringClass}`
                      : `border-gray-200 hover:border-gray-300 hover:shadow-md ${shape.cardBg}`
                  }`}
                >
                  {/* Shape Image */}
                  <div className="relative mb-6">
                    <div className={`absolute inset-0 rounded-[30px] bg-gradient-to-br ${shape.accentGlow} opacity-60 blur-lg`} />
                    <div className="relative mx-auto w-28 h-28 sm:w-32 sm:h-32 rounded-[26px] bg-white shadow-lg flex items-center justify-center border border-white/70">
                      <img
                        src={shape.image}
                        alt={shape.name}
                        className="w-16 sm:w-20 h-16 sm:h-20 object-contain"
                      />
                    </div>
                  </div>

                  {/* Shape Info */}
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{shape.name}</h3>
                    <p className="text-gray-600">{shape.description}</p>
                  </div>

                  {/* Hover Effect */}
                  <div className={`mt-4 text-sm font-medium transition-colors flex items-center gap-2 ${
                    isSelected ? shape.highlight : `text-gray-400 ${shape.hoverHighlight}`
                  }`}>
                    <span className="inline-block w-2 h-2 rounded-full bg-current opacity-70" />
                    {isSelected ? 'Selectat' : 'Selectează această formă'}
                  </div>
                </motion.button>
              )
            })}
          </div>
        </motion.div>

        {/* Size Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Label className="text-lg font-semibold mb-4 block">Dimensiune Lamelă</Label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {availableSizes.map((size) => (
              <button
                key={size.id}
                onClick={() => updateLamella('size', size.id)}
                className={`p-4 rounded-xl border-2 font-medium transition-all duration-300 hover:scale-105 ${
                  formData.lamella?.size === size.id
                    ? 'border-yellow-500 bg-yellow-50 text-yellow-700 shadow-lg'
                    : 'border-gray-200 hover:border-yellow-300 text-gray-700'
                }`}
              >
                <div className="text-2xl font-bold mb-1">{size.name}</div>
                <div className="text-xs text-gray-500">lățime</div>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Spacing Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Label className="text-lg font-semibold mb-4 block">Distanță între Lamele</Label>
          <RadioGroup
            value={formData.lamella?.spacing || 'mica'}
            onValueChange={(value) => updateLamella('spacing', value)}
            className="grid md:grid-cols-2 gap-4"
          >
            {[
              { value: 'mica', label: 'Mică (0-4mm)', desc: 'Pentru mai multă intimitate', range: '0-4mm' },
              { value: 'mare', label: 'Mare (5-8mm)', desc: 'Pentru mai multă ventilație', range: '5-8mm' },
            ].map((spacing) => (
              <div key={spacing.value} className="relative">
                <RadioGroupItem
                  value={spacing.value}
                  id={spacing.value}
                  className="peer sr-only"
                />
                <label
                  htmlFor={spacing.value}
                  className={`flex flex-col p-6 rounded-xl border-2 cursor-pointer transition-all duration-300 hover:scale-105 ${
                    formData.lamella?.spacing === spacing.value
                      ? 'border-yellow-500 bg-yellow-50 shadow-lg'
                      : 'border-gray-200 hover:border-yellow-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-lg font-bold text-gray-900">{spacing.label}</div>
                    {formData.lamella?.spacing === spacing.value && (
                      <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </div>
                  <div className="text-sm text-gray-600 mb-2">{spacing.desc}</div>
                  <div className="text-xs text-gray-500 font-mono bg-gray-100 px-2 py-1 rounded inline-block self-start">
                    {spacing.range}
                  </div>
                </label>
              </div>
            ))}
          </RadioGroup>
        </motion.div>

        {/* Info Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-blue-50 border border-blue-200 rounded-xl p-4"
        >
          <p className="text-sm text-blue-900">
            <strong>Recomandare:</strong> Distanța mică între lamele oferă mai multă intimitate și protecție, în timp ce distanța mare permite o ventilație mai bună și un aspect mai aerisit.
          </p>
        </motion.div>
      </div>
    </div>
  )
}

export default LamellaTypeStep
