import { motion } from 'framer-motion'
import { Clock, Zap, Calendar, Timer, Check } from 'lucide-react'
import { RadioGroup, RadioGroupItem } from '../ui/radio-group'

interface Props {
  formData: any
  updateFormData: (field: string, value: any) => void
}

const installationOptions = [
  {
    id: 'urgent',
    name: 'Repede, mai puțin de o lună',
    description: 'Priorități maxime, echipa noastră se mobilizează rapid',
    icon: Zap,
    color: 'from-red-400 to-red-600',
    badge: 'Urgent',
    badgeColor: 'bg-red-500',
  },
  {
    id: '3months',
    name: 'În 3 luni',
    description: 'Timp suficient pentru planificare și pregătire',
    icon: Calendar,
    color: 'from-blue-400 to-blue-600',
    badge: 'Standard',
    badgeColor: 'bg-blue-500',
  },
  {
    id: '6months',
    name: 'În 6 luni',
    description: 'Programare flexibilă, ideal pentru proiecte mari',
    icon: Timer,
    color: 'from-green-400 to-green-600',
    badge: 'Flexibil',
    badgeColor: 'bg-green-500',
  },
  {
    id: '12months',
    name: 'În 12 luni',
    description: 'Planificare pe termen lung, discount posibil',
    icon: Clock,
    color: 'from-purple-400 to-purple-600',
    badge: 'Planificat',
    badgeColor: 'bg-purple-500',
  },
]

const InstallationTimeStep = ({ formData, updateFormData }: Props) => {
  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-900 mb-2">Când dorești Instalarea?</h2>
      <p className="text-gray-600 mb-8">Selectează perioada în care vrei să finalizăm proiectul</p>

      <RadioGroup
        value={formData.installationTime || '3months'}
        onValueChange={(value) => updateFormData('installationTime', value)}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {installationOptions.map((option, index) => {
            const Icon = option.icon
            const isSelected = formData.installationTime === option.id

            return (
              <motion.div
                key={option.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <RadioGroupItem
                  value={option.id}
                  id={option.id}
                  className="peer sr-only"
                />
                <label
                  htmlFor={option.id}
                  className={`relative block p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 hover:scale-105 ${
                    isSelected
                      ? 'border-yellow-500 bg-yellow-50 shadow-lg'
                      : 'border-gray-200 hover:border-yellow-300 hover:shadow-md'
                  }`}
                >
                  {/* Badge */}
                  <div className={`absolute top-4 right-4 px-3 py-1 ${option.badgeColor} text-white text-xs font-bold rounded-full`}>
                    {option.badge}
                  </div>

                  {/* Selected Indicator */}
                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-2 -left-2 w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center shadow-lg"
                    >
                      <Check className="w-5 h-5 text-white" />
                    </motion.div>
                  )}

                  {/* Icon */}
                  <div className={`w-16 h-16 bg-gradient-to-br ${option.color} rounded-2xl flex items-center justify-center mb-4`}>
                    <Icon className="w-10 h-10 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{option.name}</h3>
                  <p className="text-gray-600 text-sm">{option.description}</p>

                  {/* Hover/Selected State */}
                  <div className={`mt-4 text-sm font-medium transition-colors flex items-center gap-2 ${
                    isSelected ? 'text-yellow-600' : 'text-gray-400'
                  }`}>
                    {isSelected && <Check className="w-4 h-4" />}
                    {isSelected ? 'Selectat' : 'Selectează această opțiune'}
                  </div>
                </label>
              </motion.div>
            )
          })}
        </div>
      </RadioGroup>

      {/* Info Box */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-8"
      >
        {formData.installationTime === 'urgent' && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <p className="text-sm text-red-900">
              <strong>Urgent:</strong> Pentru proiecte urgente, vom face tot posibilul să prioritizăm instalarea. Echipa noastră vă va contacta în 24 de ore pentru a stabili un program.
            </p>
          </div>
        )}
        {formData.installationTime === '12months' && (
          <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
            <p className="text-sm text-purple-900">
              <strong>Planificat:</strong> Pentru proiecte pe termen lung, putem oferi condiții speciale. Vă vom contacta pentru a discuta posibilitățile de discount și programare.
            </p>
          </div>
        )}
        {!formData.installationTime || (formData.installationTime !== 'urgent' && formData.installationTime !== '12months') && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <p className="text-sm text-blue-900">
              <strong>Notă:</strong> Perioada selectată este orientativă. Data exactă a instalării va fi stabilită împreună după măsurători și confirmarea comenzii.
            </p>
          </div>
        )}
      </motion.div>
    </div>
  )
}

export default InstallationTimeStep
