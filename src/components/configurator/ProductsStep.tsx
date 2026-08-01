import { motion } from 'framer-motion'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { RadioGroup, RadioGroupItem } from '../ui/radio-group'
import { LayoutGrid, DoorOpen, CarFront } from 'lucide-react'
import { Switch } from '../ui/switch'

interface Props {
  formData: any
  updateFormData: (field: string, value: any) => void
}

const ProductsStep = ({ formData, updateFormData }: Props) => {
  const updateProducts = (field: string, value: any) => {
    updateFormData('products', {
      ...formData.products,
      [field]: value,
    })
  }

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-900 mb-2">Produse Necesare</h2>
      <p className="text-gray-600 mb-8">Selectează elementele de care ai nevoie pentru proiectul tău</p>

      <div className="space-y-8">
        {/* Fence Panels */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-morphism bg-white/50 rounded-2xl"
        >
          <div className="flex items-center p-6">
            <div className="flex-1 flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <LayoutGrid className="w-7 h-7 text-white" />
              </div>
              <div>
                <label htmlFor="panels" className="text-xl font-bold text-gray-900 cursor-pointer block">
                  Panouri de Gard
                </label>
                <p className="text-gray-600">Panouri standard pentru împrejmuire</p>
              </div>
            </div>
            <Switch
              id="panels"
              checked={formData.products.panels}
              onCheckedChange={(checked) => updateProducts('panels', checked)}
            />
          </div>
        </motion.div>

        {/* Pedestrian Gate */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-morphism bg-white/50 rounded-2xl"
        >
          <div className="flex items-center p-6">
            <div className="flex-1 flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <DoorOpen className="w-7 h-7 text-white" />
              </div>
              <div>
                <label htmlFor="pedestrianGate" className="text-xl font-bold text-gray-900 cursor-pointer block">
                  Poartă Pietonală
                </label>
                <p className="text-gray-600">Poartă pentru acces pietoni</p>
              </div>
            </div>
            <Switch
              id="pedestrianGate"
              checked={formData.products.pedestrianGate}
              onCheckedChange={(checked) => updateProducts('pedestrianGate', checked)}
            />
          </div>

          {formData.products.pedestrianGate && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="px-6 pb-6"
            >
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                <div>
                  <Label htmlFor="pedestrianGateWidth" className="mb-2 block">Lățime (mm)</Label>
                  <Input
                    id="pedestrianGateWidth"
                    type="number"
                    min="800"
                    step="1"
                    placeholder="1000"
                    value={formData.products.pedestrianGateWidth}
                    onChange={(e) => updateProducts('pedestrianGateWidth', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="pedestrianGateHeight" className="mb-2 block">Înălțime (mm)</Label>
                  <Input
                    id="pedestrianGateHeight"
                    type="number"
                    min="1000"
                    step="1"
                    placeholder="1800"
                    value={formData.products.pedestrianGateHeight}
                    onChange={(e) => updateProducts('pedestrianGateHeight', e.target.value)}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Car Gate */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-morphism bg-white/50 rounded-2xl"
        >
          <div className="flex items-center p-6">
            <div className="flex-1 flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <CarFront className="w-7 h-7 text-white" />
              </div>
              <div>
                <label htmlFor="carGate" className="text-xl font-bold text-gray-900 cursor-pointer block">
                  Poartă Auto
                </label>
                <p className="text-gray-600">Poartă pentru acces vehicule</p>
              </div>
            </div>
            <Switch
              id="carGate"
              checked={formData.products.carGate}
              onCheckedChange={(checked) => updateProducts('carGate', checked)}
            />
          </div>

          {formData.products.carGate && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="px-6 pb-6"
            >
              <div className="space-y-4 pt-4 border-t border-gray-200">
                {/* Gate Type */}
                <div>
                  <Label className="mb-3 block font-semibold">Tip Poartă</Label>
                  <RadioGroup
                    value={formData.products.carGateType}
                    onValueChange={(value) => updateProducts('carGateType', value)}
                    className="space-y-3"
                  >
                    <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                      <RadioGroupItem value="culisanta" id="culisanta" />
                      <Label htmlFor="culisanta" className="cursor-pointer flex-1 font-normal">
                        Culisantă (glisează lateral)
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                      <RadioGroupItem value="batanta" id="batanta" />
                      <Label htmlFor="batanta" className="cursor-pointer flex-1 font-normal">
                        Batantă (se deschide ca o ușă)
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                      <RadioGroupItem value="autoportanta" id="autoportanta" />
                      <Label htmlFor="autoportanta" className="cursor-pointer flex-1 font-normal">
                        Autoportantă (fără șină)
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Dimensions */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="carGateWidth" className="mb-2 block">Lățime (mm)</Label>
                    <Input
                      id="carGateWidth"
                      type="number"
                      min="2500"
                      step="1"
                      placeholder="4000"
                      value={formData.products.carGateWidth}
                      onChange={(e) => updateProducts('carGateWidth', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="carGateHeight" className="mb-2 block">Înălțime (mm)</Label>
                    <Input
                      id="carGateHeight"
                      type="number"
                      min="1500"
                      step="1"
                      placeholder="1800"
                      value={formData.products.carGateHeight}
                      onChange={(e) => updateProducts('carGateHeight', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Info */}
        {!formData.products.panels && !formData.products.pedestrianGate && !formData.products.carGate && (
          <div className="text-center py-8">
            <p className="text-gray-500">Selectează cel puțin un produs pentru a continua</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProductsStep
