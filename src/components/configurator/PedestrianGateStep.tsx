import { motion } from 'framer-motion'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { RadioGroup, RadioGroupItem } from '../ui/radio-group'
import { DoorOpen, Check } from 'lucide-react'

interface Props {
  formData: any
  updateFormData: (field: string, value: any) => void
}

const PedestrianGateStep = ({ formData, updateFormData }: Props) => {
  const updatePedestrianGate = (field: string, value: any) => {
    updateFormData('pedestrianGate', {
      ...formData.pedestrianGate,
      [field]: value,
    })
  }

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-900 mb-2">Porți Pietonale</h2>
      <p className="text-gray-600 mb-8">Configurează poarta pentru accesul pietonal</p>

      <div className="space-y-8">
        {/* Enable/Disable */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex items-center gap-4"
        >
          <input
            type="checkbox"
            id="pedestrianGateEnabled"
            checked={formData.pedestrianGate.enabled}
            onChange={(e) => updatePedestrianGate('enabled', e.target.checked)}
            className="w-6 h-6 text-yellow-500 rounded border-gray-300 focus:ring-yellow-500"
          />
          <label htmlFor="pedestrianGateEnabled" className="text-xl font-bold text-gray-900 cursor-pointer flex items-center gap-3">
            <DoorOpen className="w-6 h-6 text-yellow-500" />
            Am nevoie de poartă pietonală
          </label>
        </motion.div>

        {formData.pedestrianGate.enabled && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-6 pt-6 border-t border-gray-200"
          >
            {/* Visual Preview */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl mb-4">
                <DoorOpen className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Poartă Pietonală</h3>
              <p className="text-gray-700">Pentru accesul confortabil al persoanelor</p>
            </div>

            {/* Dimensions */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="pedestrianGateWidth" className="text-lg font-semibold mb-3 block">
                  Lățime (metri)
                </Label>
                <div className="relative">
                  <Input
                    id="pedestrianGateWidth"
                    type="number"
                    min="0.8"
                    step="0.1"
                    placeholder="Ex: 1.0"
                    value={formData.pedestrianGate.width}
                    onChange={(e) => updatePedestrianGate('width', e.target.value)}
                    className="text-lg h-14 pr-12"
                  />
                  <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium">
                    m
                  </span>
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  Lățimea deschiderii pentru pietoni
                </p>

                {/* Quick presets */}
                <div className="flex gap-2 mt-3">
                  {[0.9, 1.0, 1.1, 1.2].map((value) => (
                    <button
                      key={value}
                      onClick={() => updatePedestrianGate('width', value.toString())}
                      className={`px-3 py-1 rounded-lg border-2 text-sm font-medium transition-all ${
                        formData.pedestrianGate.width === value.toString()
                          ? 'border-yellow-500 bg-yellow-50 text-yellow-700'
                          : 'border-gray-200 hover:border-yellow-300'
                      }`}
                    >
                      {value}m
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <Label htmlFor="pedestrianGateHeight" className="text-lg font-semibold mb-3 block">
                  Înălțime (metri)
                </Label>
                <div className="relative">
                  <Input
                    id="pedestrianGateHeight"
                    type="number"
                    min="1.0"
                    step="0.1"
                    placeholder="Ex: 1.8"
                    value={formData.pedestrianGate.height}
                    onChange={(e) => updatePedestrianGate('height', e.target.value)}
                    className="text-lg h-14 pr-12"
                  />
                  <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium">
                    m
                  </span>
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  Înălțimea porții pietonale
                </p>

                {/* Quick presets */}
                <div className="flex gap-2 mt-3">
                  {[1.5, 1.8, 2.0, 2.5].map((value) => (
                    <button
                      key={value}
                      onClick={() => updatePedestrianGate('height', value.toString())}
                      className={`px-3 py-1 rounded-lg border-2 text-sm font-medium transition-all ${
                        formData.pedestrianGate.height === value.toString()
                          ? 'border-yellow-500 bg-yellow-50 text-yellow-700'
                          : 'border-gray-200 hover:border-yellow-300'
                      }`}
                    >
                      {value}m
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Opening Direction */}
            <div>
              <Label className="text-lg font-semibold mb-4 block">Sens Deschidere Poartă</Label>
              <RadioGroup
                value={formData.pedestrianGate.openingDirection || 'stanga'}
                onValueChange={(value) => updatePedestrianGate('openingDirection', value)}
                className="grid md:grid-cols-2 gap-4"
              >
                {[
                  { value: 'stanga', label: 'Deschidere Stânga', desc: 'Poarta se deschide spre stânga' },
                  { value: 'dreapta', label: 'Deschidere Dreapta', desc: 'Poarta se deschide spre dreapta' },
                ].map((direction) => (
                  <div key={direction.value} className="relative">
                    <RadioGroupItem
                      value={direction.value}
                      id={direction.value}
                      className="peer sr-only"
                    />
                    <label
                      htmlFor={direction.value}
                      className={`flex flex-col p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 hover:scale-105 ${
                        formData.pedestrianGate.openingDirection === direction.value
                          ? 'border-yellow-500 bg-yellow-50 shadow-lg'
                          : 'border-gray-200 hover:border-yellow-300'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="text-base font-bold text-gray-900">{direction.label}</div>
                        {formData.pedestrianGate.openingDirection === direction.value && (
                          <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        )}
                      </div>
                      <div className="text-sm text-gray-600">{direction.desc}</div>
                    </label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            {/* Optional Accessories */}
            <div>
              <Label className="text-lg font-semibold mb-4 block">Accesorii Opționale</Label>
              <div className="space-y-3">
                {/* Electromagnetic Lock */}
                <div className="glass-morphism bg-white/50 rounded-xl p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-bold text-gray-900">Yală Electromagnetică</h4>
                      </div>
                      <p className="text-sm text-gray-600">
                        Sistem de blocare electronic pentru siguranță sporită
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      id="electromagneticLock"
                      checked={formData.pedestrianGate.electromagneticLock}
                      onChange={(e) => updatePedestrianGate('electromagneticLock', e.target.checked)}
                      className="w-5 h-5 text-yellow-500 rounded border-gray-300 focus:ring-yellow-500 flex-shrink-0 mt-1"
                    />
                  </div>
                </div>

                {/* Stainless Steel Handle */}
                <div className="glass-morphism bg-white/50 rounded-xl p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-bold text-gray-900">Mâner Inox</h4>
                      </div>
                      <p className="text-sm text-gray-600">
                        Mâner premium din oțel inoxidabil, rezistent la coroziune
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      id="stainlessSteelHandle"
                      checked={formData.pedestrianGate.stainlessSteelHandle}
                      onChange={(e) => updatePedestrianGate('stainlessSteelHandle', e.target.checked)}
                      className="w-5 h-5 text-yellow-500 rounded border-gray-300 focus:ring-yellow-500 flex-shrink-0 mt-1"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Info Boxes */}
            <div className="space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                <p className="text-sm text-green-900">
                  <strong>Standard:</strong> Lățimea standard pentru o poartă pietonală este de 1.0m, iar înălțimea recomandată este de 1.8m.
                </p>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <p className="text-sm text-blue-900">
                  <strong>Notă:</strong> Poarta pietonală va fi realizată în același stil și culoare ca și panourile pentru un aspect unitar.
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {!formData.pedestrianGate.enabled && (
          <div className="text-center py-12 text-gray-500">
            Activează opțiunea de mai sus pentru a configura poarta pietonală
          </div>
        )}
      </div>
    </div>
  )
}

export default PedestrianGateStep

