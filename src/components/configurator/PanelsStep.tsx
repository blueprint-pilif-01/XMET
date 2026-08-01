import { motion } from 'framer-motion'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { LayoutGrid, Plus, Trash2, Calculator } from 'lucide-react'
import { Button } from '../ui/button'
import { calculateAreaSquareMeters, formatSquareMeters } from '../../lib/measurements'

interface Props {
  formData: any
  updateFormData: (field: string, value: any) => void
}

interface Panel {
  id: string
  count: number | string
  width: string
  height: string
}

const PanelsStep = ({ formData, updateFormData }: Props) => {
  const updatePanels = (field: string, value: any) => {
    updateFormData('panels', {
      ...formData.panels,
      [field]: value,
    })
  }

  const panels: Panel[] = formData.panels?.panelsList || []

  const addPanel = () => {
    const newPanel: Panel = {
      id: Date.now().toString(),
      count: '',
      width: '',
      height: '',
    }
    updatePanels('panelsList', [...panels, newPanel])
  }

  const removePanel = (id: string) => {
    updatePanels('panelsList', panels.filter((p) => p.id !== id))
  }

  const updatePanel = (id: string, field: keyof Panel, value: any) => {
    updatePanels(
      'panelsList',
      panels.map((p) => (p.id === id ? { ...p, [field]: value } : p))
    )
  }

  const calculateTotalArea = () => {
    return panels.reduce((total, panel) => {
      return total + calculateAreaSquareMeters(panel.width, panel.height, panel.count)
    }, 0)
  }

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-900 mb-2">Panouri de Gard</h2>
      <p className="text-gray-600 mb-8">Configurează dimensiunile și numărul de panouri pentru proiectul tău</p>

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
            id="panelsEnabled"
            checked={formData.panels.enabled}
            onChange={(e) => {
              const checked = e.target.checked
              if (checked) {
                // Create first panel automatically when enabling
                updateFormData('panels', {
                  ...formData.panels,
                  enabled: true,
                  panelsList: [{
                    id: Date.now().toString(),
                    count: '',
                    width: '',
                    height: '',
                  }],
                })
              } else {
                // Clear panels when disabling
                updateFormData('panels', {
                  ...formData.panels,
                  enabled: false,
                  panelsList: [],
                })
              }
            }}
            className="w-6 h-6 text-yellow-500 rounded border-gray-300 focus:ring-yellow-500"
          />
          <label htmlFor="panelsEnabled" className="text-xl font-bold text-gray-900 cursor-pointer flex items-center gap-3">
            <LayoutGrid className="w-6 h-6 text-yellow-500" />
            Am nevoie de panouri de gard
          </label>
        </motion.div>

        {formData.panels.enabled && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-6 pt-6 border-t border-gray-200"
          >
            {/* Visual Preview */}
            <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl">
                    <LayoutGrid className="w-10 h-10 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Panouri Personalizate</h3>
                    <p className="text-sm text-gray-700">Adaugă panouri cu dimensiuni diferite</p>
                  </div>
                </div>
                {panels.length > 0 && (
                  <div className="bg-white/80 backdrop-blur-sm rounded-xl p-3 text-center">
                    <div className="flex items-center gap-2 text-yellow-700">
                      <Calculator className="w-5 h-5" />
                      <div>
                        <div className="text-xs text-gray-600">Suprafață totală</div>
                        <div className="text-lg font-bold">{formatSquareMeters(calculateTotalArea())}</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Panels List */}
            <div className="space-y-4">
              {panels.map((panel, index) => (
                <motion.div
                  key={panel.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.05 }}
                  className="glass-morphism bg-white/50 rounded-xl p-4 sm:p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
                      <span className="text-lg font-bold text-yellow-700">#{index + 1}</span>
                    </div>

                    <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {/* Count */}
                      <div>
                        <Label htmlFor={`panel-count-${panel.id}`} className="mb-2 block text-sm font-semibold">
                          Număr Panouri
                        </Label>
                        <Input
                          id={`panel-count-${panel.id}`}
                          type="number"
                          min="1"
                          step="1"
                          placeholder="ex: 5"
                          value={panel.count}
                          onChange={(e) => {
                            const value = e.target.value === '' ? '' : parseInt(e.target.value)
                            updatePanel(panel.id, 'count', value || 1)
                          }}
                          onBlur={(e) => {
                            // Ensure we have at least 1 when user leaves the field
                            if (!e.target.value || parseInt(e.target.value) < 1) {
                              updatePanel(panel.id, 'count', 1)
                            }
                          }}
                          className="h-12"
                        />
                      </div>

                      {/* Width */}
                      <div>
                        <Label htmlFor={`panel-width-${panel.id}`} className="mb-2 block text-sm font-semibold">
                          Lățime (mm)
                        </Label>
                        <div className="relative">
                          <Input
                            id={`panel-width-${panel.id}`}
                            type="number"
                            min="500"
                            step="1"
                            placeholder="ex: lățime"
                            value={panel.width}
                            onChange={(e) => updatePanel(panel.id, 'width', e.target.value)}
                            className="h-12 pr-10"
                          />
                          <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">
                            mm
                          </span>
                        </div>
                      </div>

                      {/* Height */}
                      <div>
                        <Label htmlFor={`panel-height-${panel.id}`} className="mb-2 block text-sm font-semibold">
                          Înălțime (mm)
                        </Label>
                        <div className="relative">
                          <Input
                            id={`panel-height-${panel.id}`}
                            type="number"
                            min="500"
                            step="1"
                            placeholder="ex: înălțime"
                            value={panel.height}
                            onChange={(e) => updatePanel(panel.id, 'height', e.target.value)}
                            className="h-12 pr-10"
                          />
                          <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">
                            mm
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Delete Button */}
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removePanel(panel.id)}
                      className="flex-shrink-0 text-red-500 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="w-5 h-5" />
                    </Button>
                  </div>

                  {/* Panel Summary */}
                  <div className="mt-3 pt-3 border-t border-gray-200 text-sm text-gray-600">
                    Suprafață: <span className="font-bold text-gray-900">
                      {formatSquareMeters(calculateAreaSquareMeters(panel.width, panel.height, panel.count))}
                    </span>
                  </div>
                </motion.div>
              ))}

              {/* Add Panel Button */}
              <Button
                onClick={addPanel}
                variant="outline"
                className="w-full h-16 border-2 border-dashed border-gray-300 hover:border-yellow-400 hover:bg-yellow-50 transition-all"
              >
                <Plus className="w-5 h-5 mr-2" />
                Adaugă Panouri
              </Button>
            </div>

            {/* Info Box */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <p className="text-sm text-blue-900">
                <strong>Notă:</strong> Poți adăuga mai multe configurații de panouri cu dimensiuni diferite. Dimensiunile finale vor fi ajustate după măsurătorile profesionale efectuate de echipa noastră.
              </p>
            </div>
          </motion.div>
        )}

        {!formData.panels.enabled && (
          <div className="text-center py-12 text-gray-500">
            Activează opțiunea de mai sus pentru a configura panourile
          </div>
        )}
      </div>
    </div>
  )
}

export default PanelsStep
