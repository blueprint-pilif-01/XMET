import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { CheckCircle, Home, Mail, Phone, MapPin, Sparkles } from 'lucide-react'
import { Button } from '../ui/button'
import confetti from 'canvas-confetti'
import { useEffect } from 'react'
import { getRalColorById } from '../../data/ralColors'
import {
  LAMELLA_SHAPE_LABELS,
  LAMELLA_SPACING_LABELS,
  CAR_GATE_TYPE_LABELS,
  PEDESTRIAN_DIRECTION_LABELS,
  INSTALLATION_LABELS,
} from '../../constants/configuratorLabels'
import { formatDimensionPair } from '../../lib/measurements'

interface Props {
  formData: any
}

const SuccessScreen = ({ formData }: Props) => {
  const lamellaShape = LAMELLA_SHAPE_LABELS[formData?.lamella?.shape] || 'Nespecificat'
  const lamellaSize = formData?.lamella?.size || 'N/A'
  const lamellaSpacing = LAMELLA_SPACING_LABELS[formData?.lamella?.spacing] || 'Nespecificat'

  const colorInfo = getRalColorById(formData?.general?.color || '')
  const colorLabel = colorInfo ? `${colorInfo.code} • ${colorInfo.name}` : 'Nu a fost selectată o culoare'

  const panelsEnabled = Boolean(formData?.panels?.enabled)
  const panelList = formData?.panels?.panelsList || []
  const hasPanelList = panelsEnabled && panelList.length > 0
  const rawPanelsGeneralDimensions = formatDimensionPair(formData?.panels?.length, formData?.panels?.height)
  const panelsGeneralDimensions = panelsEnabled && rawPanelsGeneralDimensions ? rawPanelsGeneralDimensions : null

  const carGateEnabled = Boolean(formData?.carGate?.enabled)
  const carGateType = CAR_GATE_TYPE_LABELS[formData?.carGate?.type] || formData?.carGate?.type || 'Neselectat'
  const rawCarGateDimensions = formatDimensionPair(formData?.carGate?.width, formData?.carGate?.height)
  const carGateDimensions = rawCarGateDimensions || 'Dimensiuni în curs de stabilire'

  const pedestrianGateEnabled = Boolean(formData?.pedestrianGate?.enabled)
  const rawPedestrianGateDimensions = formatDimensionPair(
    formData?.pedestrianGate?.width,
    formData?.pedestrianGate?.height
  )
  const pedestrianGateDimensions = rawPedestrianGateDimensions || 'Dimensiuni în curs de stabilire'
  const pedestrianGateDirection =
    PEDESTRIAN_DIRECTION_LABELS[formData?.pedestrianGate?.openingDirection] ||
    formData?.pedestrianGate?.openingDirection ||
    'Neselectat'

  const installationPreference =
    INSTALLATION_LABELS[formData?.installationTime] || formData?.installationTime || 'Nespecificat'

  useEffect(() => {
    // Trigger confetti animation
    const duration = 3000
    const animationEnd = Date.now() + duration
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0, useWorker: false, disableForReducedMotion: true }

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min
    }

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now()

      if (timeLeft <= 0) {
        return clearInterval(interval)
      }

      const particleCount = 50 * (timeLeft / duration)
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      })
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      })
    }, 250)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl w-full"
      >
        <div className="text-center mb-12">
          {/* Success Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="inline-flex items-center justify-center w-24 h-24 bg-green-500 rounded-full mb-6 shadow-2xl"
          >
            <CheckCircle className="w-16 h-16 text-white" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-5xl font-black text-gray-900 mb-4"
          >
            Cererea Ta a Fost Trimisă!
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-gray-600 mb-8"
          >
            Mulțumim pentru încredere! Echipa XMET te va contacta în cel mai scurt timp.
          </motion.p>
        </div>

        {/* Summary Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-morphism rounded-3xl p-8 mb-8 shadow-2xl"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Rezumat Configurare</h2>
          <div className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-gray-100 p-4 bg-white/70">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Tip lamelă</h3>
                <p className="text-gray-900 font-bold">{lamellaShape}</p>
                <p className="text-sm text-gray-600 mt-1">Dimensiune: {lamellaSize}</p>
                <p className="text-sm text-gray-600">Spațiere: {lamellaSpacing}</p>
              </div>
              <div className="rounded-2xl border border-gray-100 p-4 bg-white/70">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Culoare RAL</h3>
                <p className="text-gray-900 font-bold">{colorLabel}</p>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-100 p-4 bg-white/70">
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Panouri de gard</h3>
              {panelsEnabled ? (
                <div className="space-y-2 text-sm text-gray-700">
                  {hasPanelList ? (
                    panelList.map((panel: any, index: number) => (
                      <div key={panel.id || index}>
                        Panou {index + 1}: {panel.count} buc. × {formatDimensionPair(panel.width, panel.height) || 'dimensiuni indisponibile'}
                      </div>
                    ))
                  ) : (
                    <div>
                      {panelsGeneralDimensions ? `Dimensiuni generale: ${panelsGeneralDimensions}` : 'Configurare în curs de completare'}
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-sm text-gray-500">Nu au fost incluse panouri de gard.</p>
              )}
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-gray-100 p-4 bg-white/70">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Poartă auto</h3>
                {carGateEnabled ? (
                  <div className="space-y-1 text-sm text-gray-700">
                    <div>Tip: {carGateType}</div>
                    <div>Dimensiuni: {carGateDimensions}</div>
                    <div>Kit automatizare: {formData?.carGate?.automationKit ? 'Inclus' : 'Neinclus'}</div>
                  </div>
                ) : (
                  <p className="text-sm text-gray-500">Poarta auto nu este inclusă.</p>
                )}
              </div>

              <div className="rounded-2xl border border-gray-100 p-4 bg-white/70">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Poartă pietonală</h3>
                {pedestrianGateEnabled ? (
                  <div className="space-y-1 text-sm text-gray-700">
                    <div>Dimensiuni: {pedestrianGateDimensions}</div>
                    <div>Deschidere: {pedestrianGateDirection}</div>
                    <div>Yală electromagnetică: {formData?.pedestrianGate?.electromagneticLock ? 'Da' : 'Nu'}</div>
                    <div>Mâner inox: {formData?.pedestrianGate?.stainlessSteelHandle ? 'Da' : 'Nu'}</div>
                  </div>
                ) : (
                  <p className="text-sm text-gray-500">Poarta pietonală nu este inclusă.</p>
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-gray-100 p-4 bg-white/70">
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Perioadă instalare</h3>
              <p className="text-gray-900 font-semibold">{installationPreference}</p>
            </div>

            <div className="rounded-2xl border border-gray-100 p-4 bg-white/70">
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Date de contact</h3>
              <div className="text-sm text-gray-700 space-y-1">
                <div><strong>Nume:</strong> {formData?.contact?.name || 'Nespecificat'}</div>
                <div><strong>Telefon:</strong> {formData?.contact?.phone || 'Nespecificat'}</div>
                <div><strong>Email:</strong> {formData?.contact?.email || 'Nespecificat'}</div>
                <div><strong>Locație:</strong> {formData?.contact?.location || 'Nespecificat'}</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Next Steps */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-morphism rounded-3xl p-8 mb-8"
        >
          <h3 className="text-xl font-bold text-gray-900 mb-6">Ce urmează?</h3>
          
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Email de Confirmare</h4>
                <p className="text-gray-600">Vei primi imediat un email cu detaliile cererii tale</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Te Contactăm</h4>
                <p className="text-gray-600">Echipa noastră te va suna în maxim 24 de ore</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-purple-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Vizită Gratuită</h4>
                <p className="text-gray-600">Venim pentru măsurători profesionale</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-yellow-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Ofertă Finală</h4>
                <p className="text-gray-600">Primești un preț exact personalizat</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-yellow-500 rounded-3xl p-8 mb-8 text-white"
        >
          <h3 className="text-xl font-bold mb-4">Ai întrebări urgente?</h3>
          <div className="space-y-3">
            <a href="tel:+40758415142" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <Phone className="w-5 h-5" />
              <span className="font-semibold">0758415142</span>
            </a>
            <a href="mailto:comenzi@xmet.ro" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <Mail className="w-5 h-5" />
              <span className="font-semibold">comenzi@xmet.ro</span>
            </a>
          </div>
        </motion.div>

        {/* Pro Tip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75 }}
          className="bg-blue-50 border border-blue-200 rounded-3xl p-8 mb-8 text-blue-900"
        >
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Sfat Util!</h3>
              <p className="text-blue-800">
                Pentru a accelera procesul, poți pregăti câteva fotografii cu locația unde dorești montajul.
                Le poți trimite pe email când te contactăm. Așa, venim și mai pregătiți la măsurători!
              </p>
            </div>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link to="/">
            <Button size="lg" variant="outline" className="glass-morphism w-full sm:w-auto">
              <Home className="mr-2 w-5 h-5" />
              Înapoi la Acasă
            </Button>
          </Link>
          <Link to="/configurator">
            <Button size="lg" className="w-full sm:w-auto">
              Configurare Nouă
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default SuccessScreen
