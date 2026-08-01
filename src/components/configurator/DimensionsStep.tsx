import { motion } from 'framer-motion'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Ruler } from 'lucide-react'
import { formatMillimeters } from '../../lib/measurements'

interface Props {
  formData: any
  updateFormData: (field: string, value: any) => void
}

const DimensionsStep = ({ formData, updateFormData }: Props) => {
  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-900 mb-2">Dimensiuni</h2>
      <p className="text-gray-600 mb-8">Introdu dimensiunile necesare pentru proiectul tău</p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="max-w-md mx-auto"
      >
        {/* Visual Representation */}
        <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-2xl p-8 mb-8 text-center">
          <Ruler className="w-16 h-16 text-yellow-600 mx-auto mb-4" />
          <p className="text-gray-700">Măsurătorile pot fi aproximative. Echipa noastră va veni pentru măsurători exacte.</p>
        </div>

        {/* Length Input */}
        <div className="space-y-6">
          <div>
            <Label htmlFor="totalLength" className="text-lg font-semibold mb-3 block">
              Lungime Totală Gard (mm)
            </Label>
            <div className="relative">
              <Input
                id="totalLength"
                type="number"
                min="1000"
                step="1"
                placeholder="Ex: 50000"
                value={formData.totalLength}
                onChange={(e) => updateFormData('totalLength', e.target.value)}
                className="text-lg h-14 pr-12"
              />
              <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium">
                mm
              </span>
            </div>
            <p className="text-sm text-gray-500 mt-2">
              Aproximativ cât este perimetrul pe care dorești să îl împrejmuiești
            </p>
          </div>

          {/* Common Lengths */}
          <div>
            <p className="text-sm text-gray-600 mb-3">Lungimi frecvente:</p>
            <div className="grid grid-cols-4 gap-2">
              {[20000, 30000, 50000, 100000].map((length) => (
                <button
                  key={length}
                  onClick={() => updateFormData('totalLength', length.toString())}
                  className={`px-4 py-2 rounded-lg border-2 font-medium transition-all ${
                    formData.totalLength === length.toString()
                      ? 'border-yellow-500 bg-yellow-50 text-yellow-700'
                      : 'border-gray-200 hover:border-yellow-300 text-gray-700'
                  }`}
                >
                  {formatMillimeters(length)}
                </button>
              ))}
            </div>
          </div>

          {/* Info Box */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <p className="text-sm text-blue-900">
              <strong>Notă:</strong> Dimensiunile finale vor fi stabilite după măsurătorile profesionale efectuate de echipa noastră.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default DimensionsStep
