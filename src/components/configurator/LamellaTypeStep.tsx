import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { Label } from '../ui/label'
import { RadioGroup, RadioGroupItem } from '../ui/radio-group'

interface Props {
  formData: any
  updateFormData: (field: string, value: any) => void
}

const lamellaTypes: Record<string, Record<string, { id: string; name: string; width: number }[]>> = {
  orizontal: {
    rectangulara: [
      { id: '40mm', name: '40mm', width: 40 },
      { id: '60mm', name: '60mm', width: 60 },
      { id: '100mm', name: '100mm', width: 100 },
      { id: '160mm', name: '160mm', width: 160 },
    ],
    jaluzea: [],
  },
  vertical: {
    rectangulara: [
      { id: '40mm', name: '40mm', width: 40 },
      { id: '100mm', name: '100mm', width: 100 },
      { id: '160mm', name: '160mm', width: 160 },
    ],
    jaluzea: [],
  },
}

const modelTypes = [
  {
    id: 'orizontal',
    name: 'Model Orizontal',
    description: 'Lamele montate orizontal — aspect clasic, elegant',
  },
  {
    id: 'vertical',
    name: 'Model Vertical',
    description: 'Lamele montate vertical — aspect modern, înalt',
  },
]

interface LamellaShape {
  id: string
  name: string
  description: string
  image: string
  accentGlow: string
  ringClass: string
  highlight: string
  hoverHighlight: string
  cardBg: string
  selectedBg: string
}

const JaluzeaIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 80 80" fill="none" className={className}>
    {[0, 1, 2, 3, 4].map((i) => (
      <rect
        key={i}
        x="8"
        y={8 + i * 14}
        width="64"
        height="10"
        rx="2"
        fill="currentColor"
        opacity={0.85}
        transform={`skewY(-6) translate(0, ${i * 1.5})`}
      />
    ))}
  </svg>
)

const shapeRectangulara: LamellaShape = {
  id: 'rectangulara',
  name: 'Lamelă Rectangulară',
  description: 'Design clasic cu lamele dreptunghiulare',
  image: '/lamela-rectangulara.png',
  accentGlow: 'from-yellow-400 via-yellow-200 to-white',
  ringClass: 'ring-yellow-400/60',
  highlight: 'text-yellow-600',
  hoverHighlight: 'group-hover:text-yellow-500',
  cardBg: 'bg-yellow-50',
  selectedBg: 'from-yellow-200/70 via-yellow-100/80 to-white',
}

const shapeJaluzea: LamellaShape = {
  id: 'jaluzea',
  name: 'Jaluzea',
  description: 'Lamele înclinate tip jaluzea — ventilație și intimitate',
  image: '',
  accentGlow: 'from-green-400 via-green-200 to-white',
  ringClass: 'ring-green-400/60',
  highlight: 'text-green-600',
  hoverHighlight: 'group-hover:text-green-500',
  cardBg: 'bg-green-50',
  selectedBg: 'from-green-200/70 via-green-100/80 to-white',
}

const lamellaShapesByModel: Record<string, LamellaShape[]> = {
  orizontal: [shapeRectangulara, shapeJaluzea],
  vertical: [shapeRectangulara, shapeJaluzea],
}

const LamellaTypeStep = ({ formData, updateFormData }: Props) => {
  const updateLamella = (field: string, value: any) => {
    updateFormData('lamella', {
      ...formData.lamella,
      [field]: value,
    })
  }

  const selectedModelType = formData.lamella?.modelType || 'orizontal'
  const selectedShape = formData.lamella?.shape || 'rectangulara'
  const availableShapes = lamellaShapesByModel[selectedModelType] || lamellaShapesByModel.orizontal
  const availableSizes =
    lamellaTypes[selectedModelType]?.[selectedShape] ||
    lamellaTypes.orizontal.rectangulara
  const showSizes = selectedShape !== 'jaluzea' && availableSizes.length > 0

  const handleModelTypeChange = (modelType: string) => {
    const firstShape = 'rectangulara'
    const firstSize = lamellaTypes[modelType]?.[firstShape]?.[0]?.id || '40mm'
    updateFormData('lamella', {
      ...formData.lamella,
      modelType,
      shape: firstShape,
      size: firstSize,
    })
  }

  const handleShapeChange = (shapeId: string) => {
    const sizes = lamellaTypes[selectedModelType]?.[shapeId] || []
    const firstSize = sizes.length > 0 ? sizes[0].id : ''
    updateFormData('lamella', {
      ...formData.lamella,
      shape: shapeId,
      size: firstSize,
    })
  }

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-900 mb-2">Tip Model</h2>
      <p className="text-gray-600 mb-8">Alege orientarea, forma și dimensiunea lamelelor</p>

      <div className="space-y-8">
        {/* Model Type Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
        >
          <Label className="text-lg font-semibold mb-4 block">Orientare Model</Label>
          <div className="grid grid-cols-2 gap-4">
            {modelTypes.map((model, index) => {
              const isSelected = selectedModelType === model.id
              const isHorizontal = model.id === 'orizontal'
              return (
                <motion.button
                  key={model.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + index * 0.08 }}
                  onClick={() => handleModelTypeChange(model.id)}
                  className={`relative flex flex-col items-center p-5 sm:p-6 rounded-2xl border-2 transition-all duration-300 text-center group hover:scale-[1.02] ${
                    isSelected
                      ? 'border-yellow-500 bg-yellow-50 shadow-xl ring-4 ring-offset-2 ring-offset-white ring-yellow-400/60'
                      : 'border-gray-200 hover:border-gray-300 hover:shadow-md bg-white'
                  }`}
                >
                  {/* Visual icon: horizontal or vertical lines */}
                  <div className={`mb-4 w-16 h-16 sm:w-20 sm:h-20 rounded-xl flex items-center justify-center ${
                    isSelected ? 'bg-yellow-100' : 'bg-gray-100 group-hover:bg-gray-200'
                  } transition-colors duration-300`}>
                    <div className="flex flex-col gap-[3px] items-center justify-center">
                      {isHorizontal ? (
                        <>
                          {[...Array(5)].map((_, i) => (
                            <div
                              key={i}
                              className={`h-[3px] rounded-full transition-colors duration-300 ${
                                isSelected ? 'bg-yellow-500' : 'bg-gray-400'
                              }`}
                              style={{ width: `${32 + Math.random() * 0}px` }}
                            />
                          ))}
                        </>
                      ) : (
                        <div className="flex gap-[3px] items-end">
                          {[...Array(5)].map((_, i) => (
                            <div
                              key={i}
                              className={`w-[3px] rounded-full transition-colors duration-300 ${
                                isSelected ? 'bg-yellow-500' : 'bg-gray-400'
                              }`}
                              style={{ height: '32px' }}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1">{model.name}</h3>
                  <p className="text-xs sm:text-sm text-gray-500 leading-snug">{model.description}</p>

                  {isSelected && (
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center shadow-md">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                </motion.button>
              )
            })}
          </div>
        </motion.div>

        {/* Shape Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Label className="text-lg font-semibold mb-4 block">Formă Lamelă</Label>
          <div className="grid md:grid-cols-2 gap-6">
            {availableShapes.map((shape, index) => {
              const isSelected = selectedShape === shape.id
              return (
                <motion.button
                  key={shape.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.1 }}
                  onClick={() => handleShapeChange(shape.id)}
                  className={`relative flex flex-col h-full p-6 rounded-2xl border-2 transition-all duration-300 text-left group hover:scale-[1.02] ${
                    isSelected
                      ? `border-transparent shadow-xl bg-gradient-to-br ${shape.selectedBg} ring-4 ring-offset-2 ring-offset-white ${shape.ringClass}`
                      : `border-gray-200 hover:border-gray-300 hover:shadow-md ${shape.cardBg}`
                  }`}
                >
                  <div className="relative mb-6">
                    <div className={`absolute inset-0 rounded-[30px] bg-gradient-to-br ${shape.accentGlow} opacity-60 blur-lg`} />
                    <div className="relative mx-auto w-28 h-28 sm:w-32 sm:h-32 rounded-[26px] bg-white shadow-lg flex items-center justify-center border border-white/70">
                      {shape.image ? (
                        <img
                          src={shape.image}
                          alt={shape.name}
                          className="w-16 sm:w-20 h-16 sm:h-20 object-contain"
                        />
                      ) : (
                        <JaluzeaIcon className="w-16 sm:w-20 h-16 sm:h-20 text-gray-600" />
                      )}
                    </div>
                  </div>

                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{shape.name}</h3>
                    <p className="text-gray-600">{shape.description}</p>
                  </div>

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

        {/* Size Selection — hidden for jaluzea */}
        {showSizes && (
          <motion.div
            key={`${selectedModelType}-${selectedShape}`}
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
        )}

        {/* Spacing Selection — hidden for jaluzea */}
        {selectedShape !== 'jaluzea' && <motion.div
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
              { value: 'mica', label: 'Mică (0-40mm)', desc: 'Pentru mai multă intimitate', range: '0–40mm' },
              { value: 'mare', label: 'Mare (50-80mm)', desc: 'Pentru mai multă ventilație', range: '50–80mm' },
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
        </motion.div>}

        {/* Info Box — only for non-jaluzea */}
        {selectedShape !== 'jaluzea' && (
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
        )}
      </div>
    </div>
  )
}

export default LamellaTypeStep
