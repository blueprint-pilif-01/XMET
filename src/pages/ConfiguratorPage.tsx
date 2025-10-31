import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Progress } from '../components/ui/progress'
import { Button } from '../components/ui/button'
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react'
import LamellaTypeStep from '../components/configurator/LamellaTypeStep'
import GeneralStep from '../components/configurator/GeneralStep'
import PanelsStep from '../components/configurator/PanelsStep'
import CarGateStep from '../components/configurator/CarGateStep'
import PedestrianGateStep from '../components/configurator/PedestrianGateStep'
import InstallationTimeStep from '../components/configurator/InstallationTimeStep'
import ContactInfo from '../components/configurator/ContactInfo'
import SuccessScreen from '../components/configurator/SuccessScreen'
import { getRalColorById } from '../data/ralColors'
import {
  LAMELLA_SHAPE_LABELS,
  LAMELLA_SPACING_LABELS,
  CAR_GATE_TYPE_LABELS,
  PEDESTRIAN_DIRECTION_LABELS,
  INSTALLATION_LABELS,
} from '../constants/configuratorLabels'

export interface ConfiguratorData {
  lamella: {
    shape: string // rectangulara, romboid
    size: string // 80mm, 100mm, etc
    spacing: string // mica, mare
  }
  general: {
    color: string
  }
  panels: {
    enabled: boolean
    length: string // Lungime în metri
    height: string // Înălțime în metri
    panelsList: any[] // Lista de panouri personalizate
  }
  carGate: {
    enabled: boolean
    type: string // culisanta, batanta, autoportanta
    width: string
    height: string
    automationKit: boolean // Kit de automatizare
  }
  pedestrianGate: {
    enabled: boolean
    width: string
    height: string
    openingDirection: string // stanga, dreapta
    electromagneticLock: boolean
    stainlessSteelHandle: boolean
  }
  installationTime: string // urgent, 3months, 6months, 12months
  contact: {
    name: string
    phone: string
    email: string
    location: string
  }
}

const ConfiguratorPage = () => {
  const [currentStep, setCurrentStep] = useState(0)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState<ConfiguratorData>({
    lamella: {
      shape: 'rectangulara',
      size: '80mm',
      spacing: 'mica',
    },
    general: {
      color: 'ral7016',
    },
    panels: {
      enabled: false,
      length: '',
      height: '',
      panelsList: [],
    },
    carGate: {
      enabled: false,
      type: '',
      width: '',
      height: '',
      automationKit: false,
    },
    pedestrianGate: {
      enabled: false,
      width: '',
      height: '',
      openingDirection: 'stanga',
      electromagneticLock: false,
      stainlessSteelHandle: false,
    },
    installationTime: '3months',
    contact: {
      name: '',
      phone: '',
      email: '',
      location: '',
    },
  })

  const steps = [
    { id: 0, title: 'Tip Lamelă', component: LamellaTypeStep },
    { id: 1, title: 'Culoare RAL', component: GeneralStep },
    { id: 2, title: 'Panouri', component: PanelsStep },
    { id: 3, title: 'Porți Auto', component: CarGateStep },
    { id: 4, title: 'Porți Pietonale', component: PedestrianGateStep },
    { id: 5, title: 'Instalare', component: InstallationTimeStep },
    { id: 6, title: 'Oferta', component: ContactInfo },
  ]

  const progress = ((currentStep + 1) / steps.length) * 100

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleSubmit = async () => {
    // Send email with form data
    try {
      const colorInfo = getRalColorById(formData.general.color)

      const lamellaSummary = [
        `Formă: ${LAMELLA_SHAPE_LABELS[formData.lamella.shape] || formData.lamella.shape}`,
        `Dimensiune: ${formData.lamella.size}`,
        `Spațiere: ${LAMELLA_SPACING_LABELS[formData.lamella.spacing] || formData.lamella.spacing}`,
      ]

      const panelsSummaryLines = formData.panels.enabled
        ? formData.panels.panelsList?.length > 0
          ? formData.panels.panelsList.map(
              (panel: any, index: number) =>
                `Panou ${index + 1}: ${panel.count} buc. × ${panel.width}m × ${panel.height}m`
            )
          : (formData.panels.length && formData.panels.height
              ? [`Dimensiuni generale: ${formData.panels.length}m × ${formData.panels.height}m`]
              : ['Activat - detalii urmează'])
        : ['Nu sunt incluse']

      const carGateSummaryLines = formData.carGate.enabled
        ? [
            `Tip: ${CAR_GATE_TYPE_LABELS[formData.carGate.type] || formData.carGate.type || 'Selectează tipul'}`,
            formData.carGate.width && formData.carGate.height
              ? `Dimensiuni: ${formData.carGate.width}m × ${formData.carGate.height}m`
              : null,
            `Kit automatizare: ${formData.carGate.automationKit ? 'Inclus' : 'Neinclus'}`,
          ].filter(Boolean)
        : ['Nu este inclusă']

      const pedestrianSummaryLines = formData.pedestrianGate.enabled
        ? [
            formData.pedestrianGate.width && formData.pedestrianGate.height
              ? `Dimensiuni: ${formData.pedestrianGate.width}m × ${formData.pedestrianGate.height}m`
              : 'Dimensiuni: în curs de completare',
            `Deschidere: ${
              PEDESTRIAN_DIRECTION_LABELS[formData.pedestrianGate.openingDirection] ||
              formData.pedestrianGate.openingDirection ||
              'Selectează sensul'
            }`,
            `Yală electromagnetică: ${formData.pedestrianGate.electromagneticLock ? 'Da' : 'Nu'}`,
            `Mâner inox: ${formData.pedestrianGate.stainlessSteelHandle ? 'Da' : 'Nu'}`,
          ]
        : ['Nu este inclusă']

      const installationPreference =
        INSTALLATION_LABELS[formData.installationTime] || formData.installationTime || 'Nespecificat'

      const summaryText = `
Nouă cerere configurator XMET
================================

TIP LAMELĂ
${lamellaSummary.join('\n')}

CULOARE RAL
${colorInfo ? `${colorInfo.code} - ${colorInfo.name}` : 'Nu a fost selectată o culoare'}

PANOURI DE GARD
${panelsSummaryLines.join('\n')}

POARTĂ AUTO
${carGateSummaryLines.join('\n')}

POARTĂ PIETONALĂ
${pedestrianSummaryLines.join('\n')}

PERIOADĂ INSTALARE
${installationPreference}

DATE DE CONTACT
Nume: ${formData.contact.name}
Telefon: ${formData.contact.phone}
Email: ${formData.contact.email}
Locație: ${formData.contact.location}
      `.trim()

      const response = await fetch('https://formsubmit.co/ajax/comenzi@xmet.ro', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          Nume: formData.contact.name,
          Telefon: formData.contact.phone,
          Email: formData.contact.email,
          Locatie: formData.contact.location,
          'Tip Lamelă': lamellaSummary.join(' | '),
          'Culoare RAL': colorInfo ? `${colorInfo.code} - ${colorInfo.name}` : 'Neselectat',
          'Panouri de gard': panelsSummaryLines.join(' | '),
          'Poartă auto': carGateSummaryLines.join(' | '),
          'Poartă pietonală': pedestrianSummaryLines.join(' | '),
          'Perioadă instalare': installationPreference,
          Rezumat: summaryText,
          _subject: 'Nouă cerere configurator XMET',
          _replyto: formData.contact.email,
        }),
      })

      if (!response.ok) {
        const result = await response.json().catch(() => ({}))
        throw new Error(result?.message || 'Cererea nu a putut fi trimisă.')
      }

      setIsSubmitted(true)
    } catch (error) {
      console.error('Error submitting form:', error)
      alert('A apărut o eroare. Vă rugăm să încercați din nou.')
    }
  }

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }))
  }

  const CurrentStepComponent = steps[currentStep].component

  if (isSubmitted) {
    return <SuccessScreen formData={formData} />
  }

  return (
    <div className="min-h-screen pt-20 sm:pt-24 lg:pt-32 pb-8 sm:pb-12 lg:pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-6 sm:mb-8 lg:mb-12"
        >
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-2 sm:mb-4">
            Configurează-ți <span className="text-gradient">Proiectul</span>
          </h1>
          <p className="text-sm sm:text-base lg:text-xl text-gray-600 px-4">
            Completează câțiva pași simpli pentru a primi o ofertă personalizată
          </p>
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-6 sm:mb-8 lg:mb-12"
        >
          {/* Current Step Title - Mobile */}
          <div className="md:hidden mb-4">
            <div className="text-center">
              <div className="text-xs text-gray-500 mb-1">Pasul {currentStep + 1} din {steps.length}</div>
              <h3 className="text-lg font-bold text-gray-900">{steps[currentStep].title}</h3>
            </div>
          </div>

          {/* Progress Dots - Mobile */}
          <div className="md:hidden flex items-center justify-center gap-2 mb-4">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className={`transition-all duration-300 rounded-full ${
                  index === currentStep
                    ? 'w-8 h-2 bg-yellow-500'
                    : index < currentStep
                    ? 'w-2 h-2 bg-yellow-400'
                    : 'w-2 h-2 bg-gray-300'
                }`}
              />
            ))}
          </div>

          {/* Progress Steps - Desktop */}
          <div className="hidden md:flex items-start justify-between mb-6">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center flex-1">
                <div className="flex flex-col items-center w-full">
                  <div
                    className={`w-10 h-10 lg:w-12 lg:h-12 rounded-full flex items-center justify-center text-base lg:text-lg font-bold transition-all duration-300 ${
                      index === currentStep
                        ? 'bg-yellow-500 text-white shadow-lg ring-4 ring-yellow-200'
                        : index < currentStep
                        ? 'bg-yellow-400 text-white shadow-md'
                        : 'bg-gray-200 text-gray-400'
                    }`}
                  >
                    {index < currentStep ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      index + 1
                    )}
                  </div>
                  <span className={`text-xs lg:text-sm mt-2 font-medium text-center px-1 transition-all duration-300 ${
                    index === currentStep ? 'text-yellow-600 font-bold' :
                    index < currentStep ? 'text-yellow-500' :
                    'text-gray-400'
                  }`}>
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div className={`flex-1 h-1 mx-2 lg:mx-4 transition-all duration-300 rounded-full ${
                    index < currentStep ? 'bg-yellow-400' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>

          {/* Progress Bar */}
          <Progress value={progress} className="h-2" />
        </motion.div>

        {/* Step Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="glass-morphism rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-12 mb-6 sm:mb-8 shadow-2xl"
          >
            <CurrentStepComponent
              formData={formData}
              updateFormData={updateFormData}
            />
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4"
        >
          <Button
            size="lg"
            variant="outline"
            onClick={handleBack}
            disabled={currentStep === 0}
            className="glass-morphism w-full sm:w-auto order-2 sm:order-1"
          >
            <ArrowLeft className="mr-2 w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-sm sm:text-base">Înapoi</span>
          </Button>

          {currentStep === steps.length - 1 ? (
            <Button
              size="lg"
              onClick={handleSubmit}
              disabled={!formData.contact.name || !formData.contact.phone || !formData.contact.email}
              className="px-6 sm:px-8 w-full sm:w-auto order-1 sm:order-2"
            >
              <span className="text-sm sm:text-base">Trimite Cererea</span>
              <CheckCircle className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
            </Button>
          ) : (
            <Button
              size="lg"
              onClick={handleNext}
              disabled={
                (currentStep === 0 && (!formData.lamella.shape || !formData.lamella.size || !formData.lamella.spacing)) ||
                (currentStep === 1 && !formData.general.color)
              }
              className="w-full sm:w-auto order-1 sm:order-2"
            >
              <span className="text-sm sm:text-base">{currentStep < 2 ? 'Continuă' : currentStep < 6 ? 'Continuă (Opțional)' : 'Continuă'}</span>
              <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
            </Button>
          )}
        </motion.div>

        {/* Help Text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 sm:mt-8 text-center text-xs sm:text-sm text-gray-500 px-4"
        >
          <p>Ai întrebări? Contactează-ne la <a href="tel:+40758415142" className="text-yellow-600 hover:underline break-all">0758415142</a> sau <a href="mailto:comenzi@xmet.ro" className="text-yellow-600 hover:underline">comenzi@xmet.ro</a></p>
        </motion.div>
      </div>
    </div>
  )
}

export default ConfiguratorPage
