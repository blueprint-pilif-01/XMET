import { useState, useEffect } from 'react'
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
import GateVisualization from '../components/configurator/GateVisualization'
import { getRalColorById } from '../data/ralColors'
import { formatDimensionPair } from '../lib/measurements'
import {
  MODEL_TYPE_LABELS,
  LAMELLA_SHAPE_LABELS,
  LAMELLA_SPACING_LABELS,
  CAR_GATE_TYPE_LABELS,
  PEDESTRIAN_DIRECTION_LABELS,
  INSTALLATION_LABELS,
} from '../constants/configuratorLabels'

export interface ConfiguratorData {
  lamella: {
    modelType: string // orizontal, vertical
    shape: string // rectangulara, romboid
    size: string // 40mm, 60mm, 100mm, 120mm, 160mm, etc.
    spacing: string // mica, mare
  }
  general: {
    color: string
  }
  panels: {
    enabled: boolean
    length: string // Lungime în milimetri
    height: string // Înălțime în milimetri
    panelsList: any[] // Lista de panouri personalizate
  }
  carGate: {
    enabled: boolean
    quantity: number // Număr porți auto
    type: string // culisanta, batanta, autoportanta
    width: string
    height: string
    automationKit: boolean // Kit de automatizare
    embeddedPedestrianGate: boolean // Poartă pietonală încastrată în poarta auto
  }
  pedestrianGate: {
    enabled: boolean
    quantity: number // Număr porți pietonale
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
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false)
  const [formData, setFormData] = useState<ConfiguratorData>({
    lamella: {
      modelType: 'orizontal',
      shape: 'rectangulara',
      size: '40mm',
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
      quantity: 1,
      type: '',
      width: '',
      height: '',
      automationKit: false,
      embeddedPedestrianGate: false,
    },
    pedestrianGate: {
      enabled: false,
      quantity: 1,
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
    { id: 0, title: 'Tip Model', component: LamellaTypeStep },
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
    // Validate form data
    if (!formData.contact.name || !formData.contact.phone || !formData.contact.email) {
      setSubmitError('Completează nume, telefon și email înainte de trimitere.')
      return
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.contact.email)) {
      setSubmitError('Adresa de email nu este validă.')
      return
    }

    setSubmitError(null)
    setIsSubmitting(true)

    try {
      console.log('📧 [Email] Preparing form submission...')

      const colorInfo = getRalColorById(formData.general.color)

      // Build lamella summary
      const isJaluzea = formData.lamella.shape === 'jaluzea'
      const lamellaSummary = [
        `Model: ${MODEL_TYPE_LABELS[formData.lamella.modelType] || formData.lamella.modelType}`,
        `Formă: ${LAMELLA_SHAPE_LABELS[formData.lamella.shape] || formData.lamella.shape}`,
        ...(!isJaluzea && formData.lamella.size ? [`Dimensiune: ${formData.lamella.size}`] : []),
        ...(!isJaluzea ? [`Spațiere: ${LAMELLA_SPACING_LABELS[formData.lamella.spacing] || formData.lamella.spacing}`] : []),
      ]

      // Build panels summary
      const panelsSummaryLines = formData.panels.enabled
        ? formData.panels.panelsList?.length > 0
          ? formData.panels.panelsList.map((panel: any, index: number) => {
            const dimensions = formatDimensionPair(panel.width, panel.height)
            const dimensionLabel = dimensions ? ` × ${dimensions}` : ''
            return `Panou ${index + 1}: ${panel.count} buc.${dimensionLabel}`
          })
          : (() => {
            const dimensions = formatDimensionPair(formData.panels.length, formData.panels.height)
            return dimensions ? [`Dimensiuni generale: ${dimensions}`] : ['Activat - detalii urmează']
          })()
        : ['Nu sunt incluse']

      // Build car gate summary
      const carGateSummaryLines = formData.carGate.enabled
        ? [
          `Cantitate: ${formData.carGate.quantity} ${formData.carGate.quantity === 1 ? 'poartă' : 'porți'}`,
          `Tip: ${CAR_GATE_TYPE_LABELS[formData.carGate.type] || formData.carGate.type || 'Selectează tipul'}`,
          formData.carGate.width && formData.carGate.height
            ? (() => {
              const dimensions = formatDimensionPair(formData.carGate.width, formData.carGate.height)
              return dimensions ? `Dimensiuni: ${dimensions}` : null
            })()
            : null,
          `Poartă pietonală încastrată: ${formData.carGate.embeddedPedestrianGate ? 'Da' : 'Nu'}`,
          `Kit automatizare: ${formData.carGate.automationKit ? 'Inclus' : 'Neinclus'}`,
        ].filter(Boolean)
        : ['Nu este inclusă']

      // Build pedestrian gate summary
      const pedestrianSummaryLines = formData.pedestrianGate.enabled
        ? [
          `Cantitate: ${formData.pedestrianGate.quantity} ${formData.pedestrianGate.quantity === 1 ? 'poartă' : 'porți'}`,
          (() => {
            const dimensions = formatDimensionPair(
              formData.pedestrianGate.width,
              formData.pedestrianGate.height
            )
            return dimensions ? `Dimensiuni: ${dimensions}` : 'Dimensiuni: în curs de completare'
          })(),
          `Deschidere: ${PEDESTRIAN_DIRECTION_LABELS[formData.pedestrianGate.openingDirection] ||
          formData.pedestrianGate.openingDirection ||
          'Selectează sensul'
          }`,
          `Yală electromagnetică: ${formData.pedestrianGate.electromagneticLock ? 'Da' : 'Nu'}`,
          `Mâner inox: ${formData.pedestrianGate.stainlessSteelHandle ? 'Da' : 'Nu'}`,
        ]
        : ['Nu este inclusă']

      const installationPreference =
        INSTALLATION_LABELS[formData.installationTime] || formData.installationTime || 'Nespecificat'

      // Build full summary text
      const summaryText = `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   NOUĂ CERERE CONFIGURATOR XMET
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📋 TIP MODEL & LAMELĂ
${lamellaSummary.join('\n')}

🎨 CULOARE RAL
${colorInfo ? `${colorInfo.code} - ${colorInfo.name}` : 'Nu a fost selectată o culoare'}

🔲 PANOURI DE GARD
${panelsSummaryLines.join('\n')}

🚗 POARTĂ AUTO
${carGateSummaryLines.join('\n')}

🚶 POARTĂ PIETONALĂ
${pedestrianSummaryLines.join('\n')}

📅 PERIOADĂ INSTALARE
${installationPreference}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   DATE DE CONTACT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

👤 Nume: ${formData.contact.name}
📞 Telefon: ${formData.contact.phone}
📧 Email: ${formData.contact.email}
📍 Locație: ${formData.contact.location}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Trimis de pe garduri-xmet.ro
      `.trim()

      // Send to our PHP backend
      console.log('📧 [Email] Sending to server...')

      const response = await fetch('/api/send-email.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.contact.name.trim(),
          email: formData.contact.email.trim(),
          phone: formData.contact.phone.trim(),
          location: formData.contact.location.trim(),
          message: summaryText,
        }),
      })

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Failed to send email')
      }

      console.log('✅ [Email] Email sent successfully!')
      setIsSubmitted(true)
      setIsSubmitting(false)

    } catch (error) {
      console.error('❌ [Email] ERROR:', error)
      setIsSubmitting(false)

      // Provide user-friendly error message
      if (error instanceof Error) {
        setSubmitError(`Eroare la trimitere: ${error.message}`)
      } else {
        setSubmitError('A apărut o eroare la trimiterea formularului. Te rugăm să ne contactezi direct.')
      }
    }
  }

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }))
  }

  // Close modal with ESC key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isPreviewModalOpen) {
        setIsPreviewModalOpen(false)
      }
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [isPreviewModalOpen])

  const CurrentStepComponent = steps[currentStep].component

  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  )

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  if (isSubmitted) {
    return <SuccessScreen formData={formData} />
  }

  return (
    <div className="min-h-screen pt-20 sm:pt-24 lg:pt-32 pb-8 sm:pb-12 lg:pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        
        {/* Mobile: Fixed Gate Visualization at top */}
        {!isDesktop && (
          <div className="fixed top-16 left-0 right-0 z-20 px-1 bg-white/95 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white shadow-md rounded overflow-hidden"
              style={{ margin: '2px 0' }}
            >
              <div className="w-full overflow-hidden" style={{ height: '220px' }}>
                <div style={{ height: '320px', width: '100%', transform: 'translateY(-30px)' }}>
                  <GateVisualization formData={formData} />
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* Add padding top for mobile to account for fixed preview */}
        {!isDesktop && <div style={{ paddingTop: '225px' }} />}
        
        {/* Main Content Area */}
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">

          {/* Gate Visualization - Desktop only (sticky sidebar) */}
          {isDesktop && (
            <div className="lg:col-span-4 order-1 lg:order-2 mb-6 lg:mb-0">
              <div className="sticky top-40 z-10">
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-white shadow-md rounded-lg overflow-hidden cursor-pointer hover:shadow-2xl transition-all duration-300 relative group"
                  onClick={() => setIsPreviewModalOpen(true)}
                >
                  <div className="w-full" style={{ height: '600px' }}>
                    <GateVisualization formData={formData} />
                  </div>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300 flex items-center justify-center pointer-events-none">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/95 backdrop-blur-sm px-6 py-3 rounded-xl shadow-xl">
                      <p className="text-sm font-semibold text-gray-800 flex items-center gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                        </svg>
                        Click pentru mărire
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          )}

          {/* Configuration Steps */}
          <div className="lg:col-span-8 order-2 lg:order-1">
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
                    className={`transition-all duration-300 rounded-full ${index === currentStep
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
                        className={`w-10 h-10 lg:w-12 lg:h-12 rounded-full flex items-center justify-center text-base lg:text-lg font-bold transition-all duration-300 ${index === currentStep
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
                      <span className={`text-xs lg:text-sm mt-2 font-medium text-center px-1 transition-all duration-300 ${index === currentStep ? 'text-yellow-600 font-bold' :
                        index < currentStep ? 'text-yellow-500' :
                          'text-gray-400'
                        }`}>
                        {step.title}
                      </span>
                    </div>
                    {index < steps.length - 1 && (
                      <div className={`flex-1 h-1 mx-2 lg:mx-4 transition-all duration-300 rounded-full ${index < currentStep ? 'bg-yellow-400' : 'bg-gray-200'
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
                  disabled={isSubmitting || !formData.contact.name || !formData.contact.phone || !formData.contact.email}
                  className="px-6 sm:px-8 w-full sm:w-auto order-1 sm:order-2"
                >
                  <span className="text-sm sm:text-base">{isSubmitting ? 'Se trimite...' : 'Trimite Cererea'}</span>
                  <CheckCircle className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
                </Button>
              ) : (
                <Button
                  size="lg"
                  onClick={handleNext}
                  disabled={
                    (currentStep === 0 && (!formData.lamella.shape || (formData.lamella.shape !== 'jaluzea' && (!formData.lamella.size || !formData.lamella.spacing)))) ||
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

            {submitError && (
              <div className="mt-4 text-center text-sm text-red-600">
                {submitError}
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Lightbox Modal - Full Screen Preview */}
      <AnimatePresence>
        {isPreviewModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-md"
            onClick={() => setIsPreviewModalOpen(false)}
          >
            {/* Close button */}
            <button
              onClick={() => setIsPreviewModalOpen(false)}
              className="absolute top-6 right-6 z-50 bg-white/20 hover:bg-white/30 text-white p-4 rounded-full transition-all duration-200 hover:scale-110 hover:rotate-90"
              aria-label="Închide"
            >
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Modal container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative bg-white rounded-3xl shadow-2xl overflow-hidden max-w-7xl w-[95vw] max-h-[95vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 px-8 py-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-yellow-900 opacity-80">Preview Configurație</p>
                  <h3 className="text-xl font-bold text-white">
                    {MODEL_TYPE_LABELS[formData.lamella.modelType] || 'Orizontal'} — {formData.lamella.shape === 'rectangulara' ? 'Rectangulară' : 'Romboid'} {formData.lamella.size}
                  </h3>
                </div>
                <div className="text-white text-sm opacity-90">
                  {getRalColorById(formData.general.color)?.code || 'RAL'}
                </div>
              </div>

              {/* Preview content */}
              <div className="flex-1 p-8 bg-gradient-to-br from-gray-50 to-gray-100 overflow-auto">
                <div className="w-full h-full flex items-center justify-center" style={{ minHeight: '70vh' }}>
                  <GateVisualization formData={formData} />
                </div>
              </div>

              {/* Footer */}
              <div className="bg-white border-t border-gray-200 px-8 py-4 flex items-center justify-between">
                <p className="text-sm text-gray-600">
                  Apasă <kbd className="px-2 py-1 bg-gray-200 rounded text-xs font-mono">ESC</kbd> sau click în afara pentru a închide
                </p>
                <button
                  onClick={() => setIsPreviewModalOpen(false)}
                  className="px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold rounded-xl transition-colors duration-200 shadow-lg hover:shadow-xl"
                >
                  Închide Preview
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default ConfiguratorPage
