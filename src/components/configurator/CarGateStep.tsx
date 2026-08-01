import { motion } from 'framer-motion'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { RadioGroup, RadioGroupItem } from '../ui/radio-group'
import { CarFront } from 'lucide-react'

interface Props {
  formData: any
  updateFormData: (field: string, value: any) => void
}

const CarGateStep = ({ formData, updateFormData }: Props) => {
  const updateCarGate = (field: string, value: any) => {
    updateFormData('carGate', {
      ...formData.carGate,
      [field]: value,
    })
  }

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-900 mb-2">Porți Auto</h2>
      <p className="text-gray-600 mb-8">Configurează poarta pentru accesul vehiculelor</p>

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
            id="carGateEnabled"
            checked={formData.carGate.enabled}
            onChange={(e) => updateCarGate('enabled', e.target.checked)}
            className="w-6 h-6 text-yellow-500 rounded border-gray-300 focus:ring-yellow-500"
          />
          <label htmlFor="carGateEnabled" className="text-xl font-bold text-gray-900 cursor-pointer flex items-center gap-3">
            <CarFront className="w-6 h-6 text-yellow-500" />
            Am nevoie de poartă auto
          </label>
        </motion.div>

        {formData.carGate.enabled && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-6 pt-6 border-t border-gray-200"
          >
            {/* Quantity */}
            <div>
              <Label htmlFor="carGateQuantity" className="text-lg font-semibold mb-3 block">
                Cantitate Porți Auto
              </Label>
              <Input
                id="carGateQuantity"
                type="number"
                min="1"
                step="1"
                placeholder="1"
                value={formData.carGate.quantity}
                onChange={(e) => {
                  const value = e.target.value === '' ? '' : parseInt(e.target.value)
                  updateCarGate('quantity', value || 1)
                }}
                onBlur={(e) => {
                  // Ensure we have at least 1 when user leaves the field
                  if (!e.target.value || parseInt(e.target.value) < 1) {
                    updateCarGate('quantity', 1)
                  }
                }}
                className="text-lg h-14 max-w-xs"
              />
              <p className="text-sm text-gray-500 mt-2">
                Câte porți auto ai nevoie?
              </p>
            </div>

            {/* Type Selection */}
            <div>
              <Label className="text-lg font-semibold mb-4 block">Tip Poartă</Label>
              <RadioGroup
                value={formData.carGate.type}
                onValueChange={(value) => updateCarGate('type', value)}
                className="grid md:grid-cols-3 gap-4"
              >
                {[
                  { value: 'culisanta', label: 'Culisantă', desc: 'Glisează lateral pe șină' },
                  { value: 'batanta', label: 'Batantă', desc: 'Se deschide ca o ușă' },
                  { value: 'autoportanta', label: 'Autoportantă', desc: 'Fără șină inferioară' },
                ].map((type) => (
                  <div key={type.value} className="relative">
                    <RadioGroupItem
                      value={type.value}
                      id={type.value}
                      className="peer sr-only"
                    />
                    <label
                      htmlFor={type.value}
                      className={`flex flex-col p-6 rounded-xl border-2 cursor-pointer transition-all duration-300 hover:scale-105 ${
                        formData.carGate.type === type.value
                          ? 'border-yellow-500 bg-yellow-50 shadow-lg'
                          : 'border-gray-200 hover:border-yellow-300'
                      }`}
                    >
                      <div className="text-lg font-bold text-gray-900 mb-2">{type.label}</div>
                      <div className="text-sm text-gray-600">{type.desc}</div>
                      {formData.carGate.type === type.value && (
                        <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      )}
                    </label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            {/* Dimensions */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="carGateWidth" className="text-lg font-semibold mb-3 block">
                  Lățime (mm)
                </Label>
                <div className="relative">
                  <Input
                    id="carGateWidth"
                    type="number"
                    min="2500"
                    step="1"
                    placeholder="Ex: 4000"
                    value={formData.carGate.width}
                    onChange={(e) => updateCarGate('width', e.target.value)}
                    className="text-lg h-14 pr-12"
                  />
                  <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium">
                    mm
                  </span>
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  Lățimea deschiderii pentru vehicule
                </p>
              </div>

              <div>
                <Label htmlFor="carGateHeight" className="text-lg font-semibold mb-3 block">
                  Înălțime (mm)
                </Label>
                <div className="relative">
                  <Input
                    id="carGateHeight"
                    type="number"
                    min="1500"
                    step="1"
                    placeholder="Ex: 1800"
                    value={formData.carGate.height}
                    onChange={(e) => updateCarGate('height', e.target.value)}
                    className="text-lg h-14 pr-12"
                  />
                  <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium">
                    mm
                  </span>
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  Înălțimea porții auto
                </p>
              </div>
            </div>

            {/* Pedestrian Gate Embedded */}
            <div>
              <Label className="text-lg font-semibold mb-4 block">Opțiuni Speciale</Label>
              <div className="glass-morphism bg-white/50 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-gray-900 mb-1">Poartă Pietonală Încastrată în Poarta Auto</h4>
                    <p className="text-sm text-gray-600">
                      Adaugă o ușă pietonală integrată în poarta auto pentru acces facil
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    id="embeddedPedestrianGate"
                    checked={formData.carGate.embeddedPedestrianGate}
                    onChange={(e) => updateCarGate('embeddedPedestrianGate', e.target.checked)}
                    className="w-6 h-6 text-yellow-500 rounded border-gray-300 focus:ring-yellow-500"
                  />
                </div>
                {formData.carGate.embeddedPedestrianGate && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="pt-4 border-t border-gray-200"
                  >
                    <div className="bg-blue-50 rounded-lg p-4">
                      <p className="text-sm text-blue-900">
                        <strong>Avantaje:</strong> Permite accesul pietonal fără a fi nevoie să deschizi întreaga poartă auto. Dimensiunea wicket-ului va fi optimizată în funcție de dimensiunea totală a porții auto.
                      </p>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Automation Kit */}
            <div>
              <Label className="text-lg font-semibold mb-4 block">Kit de Automatizare</Label>
              <div className="glass-morphism bg-white/50 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-gray-900 mb-1">Sistem de Automatizare</h4>
                    <p className="text-sm text-gray-600">
                      Include motor, telecomandă și sistem de siguranță
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    id="automationKit"
                    checked={formData.carGate.automationKit}
                    onChange={(e) => updateCarGate('automationKit', e.target.checked)}
                    className="w-6 h-6 text-yellow-500 rounded border-gray-300 focus:ring-yellow-500"
                  />
                </div>
                {formData.carGate.automationKit && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="pt-4 border-t border-gray-200"
                  >
                    <div className="bg-yellow-50 rounded-lg p-4">
                      <p className="text-sm text-yellow-900">
                        <strong>Include:</strong> Motor electric, 2 telecomenzi, fotocelule de siguranță, lampă de semnalizare și garanție extinsă pentru sistemul de automatizare.
                      </p>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Info Box */}
            <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
              <p className="text-sm text-purple-900">
                <strong>Recomandare:</strong> Pentru accesul confortabil al vehiculelor, recomandăm o lățime minimă de 3500 mm și înălțime de 1800 mm.
              </p>
            </div>
          </motion.div>
        )}

        {!formData.carGate.enabled && (
          <div className="text-center py-12 text-gray-500">
            Activează opțiunea de mai sus pentru a configura poarta auto
          </div>
        )}
      </div>
    </div>
  )
}

export default CarGateStep
