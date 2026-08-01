import { motion } from 'framer-motion'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import {
  User,
  Phone,
  Mail,
  MapPin,
  Shield,
  Palette,
  Layers,
  LayoutGrid,
  Car,
  DoorOpen,
  CalendarClock,
  type LucideIcon,
} from 'lucide-react'
import { getRalColorById } from '../../data/ralColors'
import {
  LAMELLA_SHAPE_LABELS,
  LAMELLA_SPACING_LABELS,
  CAR_GATE_TYPE_LABELS,
  PEDESTRIAN_DIRECTION_LABELS,
  INSTALLATION_LABELS,
} from '../../constants/configuratorLabels'
import { formatDimensionPair, formatMillimeters } from '../../lib/measurements'

interface Props {
  formData: any
  updateFormData: (field: string, value: any) => void
}

const ContactInfo = ({ formData, updateFormData }: Props) => {
  type SummaryItem = {
    label: string
    value: string
  }

  const carGateDimensions = formatDimensionPair(formData.carGate?.width, formData.carGate?.height)
  const pedestrianGateDimensions = formatDimensionPair(
    formData.pedestrianGate?.width,
    formData.pedestrianGate?.height
  )

  type SummarySection = {
    key: string
    title: string
    icon: LucideIcon
    items?: SummaryItem[]
    type?: 'color'
    colorHex?: string
    colorLabel?: string
  }

  const colorData = getRalColorById(formData.general?.color)

  const panelItems: SummaryItem[] = []
  if (formData.panels?.panelsList?.length) {
    formData.panels.panelsList.forEach((panel: any, index: number) => {
      const dimensions = formatDimensionPair(panel.width, panel.height)
      panelItems.push({
        label: `Panou ${index + 1}`,
        value: dimensions ? `${panel.count} buc. × ${dimensions}` : `${panel.count} buc.`,
      })
    })
  } else if (formData.panels?.length || formData.panels?.height) {
    const lengthLabel = formatMillimeters(formData.panels?.length)
    const heightLabel = formatMillimeters(formData.panels?.height)
    const dimensionParts = [
      lengthLabel ? `${lengthLabel} lungime` : '',
      heightLabel ? `${heightLabel} înălțime` : '',
    ].filter(Boolean)

    if (dimensionParts.length) {
      panelItems.push({
        label: 'Dimensiuni',
        value: dimensionParts.join(' × '),
      })
    }
  }

  const summarySections: SummarySection[] = [
    {
      key: 'lamella',
      title: 'Tip Lamelă',
      icon: Layers,
      items: [
        {
          label: 'Formă',
          value: LAMELLA_SHAPE_LABELS[formData.lamella?.shape] || 'Nespecificat',
        },
        {
          label: 'Dimensiune',
          value: formData.lamella?.size || 'Nespecificat',
        },
        {
          label: 'Spațiere',
          value: LAMELLA_SPACING_LABELS[formData.lamella?.spacing] || 'Nespecificat',
        },
      ],
    },
    {
      key: 'color',
      title: 'Culoare RAL',
      icon: Palette,
      type: 'color',
      colorHex: colorData?.hex,
      colorLabel: colorData ? `${colorData.code} • ${colorData.name}` : 'Selectează o culoare',
    },
    {
      key: 'panels',
      title: 'Panouri de Gard',
      icon: LayoutGrid,
      items: formData.panels?.enabled
        ? panelItems.length
          ? panelItems
          : [
              {
                label: 'Status',
                value: 'Active - dimensiuni în curs de completare',
              },
            ]
        : [
            {
              label: 'Status',
              value: 'Nu sunt incluse',
            },
          ],
    },
    {
      key: 'carGate',
      title: 'Poartă Auto',
      icon: Car,
      items: formData.carGate?.enabled
        ? [
            {
              label: 'Tip',
              value: CAR_GATE_TYPE_LABELS[formData.carGate?.type] || 'Selectează tipul',
            },
            carGateDimensions
              ? {
                  label: 'Dimensiuni',
                  value: carGateDimensions,
                }
              : null,
            {
              label: 'Kit automatizare',
              value: formData.carGate?.automationKit ? 'Inclus' : 'Neinclus',
            },
          ].filter(Boolean) as SummaryItem[]
        : [
            {
              label: 'Status',
              value: 'Nu este inclusă',
            },
          ],
    },
    {
      key: 'pedestrianGate',
      title: 'Poartă Pietonală',
      icon: DoorOpen,
      items: formData.pedestrianGate?.enabled
        ? [
            {
              label: 'Dimensiuni',
              value: pedestrianGateDimensions || 'Completează dimensiunile',
            },
            {
              label: 'Deschidere',
              value: PEDESTRIAN_DIRECTION_LABELS[formData.pedestrianGate?.openingDirection] || 'Selectează sensul',
            },
            {
              label: 'Yală electromagnetică',
              value: formData.pedestrianGate?.electromagneticLock ? 'Da' : 'Nu',
            },
            {
              label: 'Mâner inox',
              value: formData.pedestrianGate?.stainlessSteelHandle ? 'Da' : 'Nu',
            },
          ]
        : [
            {
              label: 'Status',
              value: 'Nu este inclusă',
            },
          ],
    },
    {
      key: 'installation',
      title: 'Perioadă Instalare',
      icon: CalendarClock,
      items: [
        {
          label: 'Preferință',
          value: INSTALLATION_LABELS[formData.installationTime] || 'Nespecificat',
        },
      ],
    },
  ]

  const updateContact = (field: string, value: string) => {
    updateFormData('contact', {
      ...formData.contact,
      [field]: value,
    })
  }

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-900 mb-2">Informații de Contact</h2>
      <p className="text-gray-600 mb-8">Completează datele tale pentru a primi oferta personalizată</p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-morphism bg-white/70 border border-gray-200 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl mb-10"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="text-2xl font-black text-gray-900">Rezumat Configurator</h3>
            <p className="text-sm text-gray-600">
              Verifică informațiile alese înainte de a trimite cererea. Poți reveni oricând la pașii anteriori pentru modificări.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wide">
            <Shield className="w-4 h-4" />
            Date salvate temporar
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:gap-5 sm:grid-cols-2">
          {summarySections.map((section) => {
            const Icon = section.icon
            return (
              <div key={section.key} className="rounded-2xl bg-gray-50/90 border border-gray-100 p-5 sm:p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white shadow flex items-center justify-center text-yellow-500">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-lg font-bold text-gray-900">{section.title}</h4>
                </div>

                {section.type === 'color' ? (
                  <div className="flex items-center gap-4">
                    <div
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-white shadow-lg"
                      style={{ backgroundColor: section.colorHex || '#d1d5db' }}
                    />
                    <div className="flex-1">
                      <div className="text-xs uppercase text-gray-500 tracking-wider mb-1">Culoare selectată</div>
                      <div className="text-sm sm:text-base font-semibold text-gray-900">
                        {section.colorLabel || 'Nu a fost selectată o culoare'}
                      </div>
                    </div>
                  </div>
                ) : (
                  <ul className="space-y-3">
                    {section.items?.map((item) => (
                      <li key={`${section.key}-${item.label}`} className="flex flex-col">
                        <span className="text-xs uppercase tracking-wide text-gray-500">{item.label}</span>
                        <span className="text-sm sm:text-base font-semibold text-gray-900">
                          {item.value}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )
          })}
        </div>
      </motion.div>

      <div className="max-w-2xl mx-auto space-y-6">
        {/* Name */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Label htmlFor="name" className="text-lg font-semibold mb-3 flex items-center gap-2">
            <User className="w-5 h-5 text-yellow-500" />
            Nume Complet *
          </Label>
          <Input
            id="name"
            type="text"
            placeholder="Ex: Ion Popescu"
            value={formData.contact.name}
            onChange={(e) => updateContact('name', e.target.value)}
            className="text-lg h-12"
            required
          />
        </motion.div>

        {/* Phone */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Label htmlFor="phone" className="text-lg font-semibold mb-3 flex items-center gap-2">
            <Phone className="w-5 h-5 text-yellow-500" />
            Telefon *
          </Label>
          <Input
            id="phone"
            type="tel"
            placeholder="Ex: 0712345678"
            value={formData.contact.phone}
            onChange={(e) => updateContact('phone', e.target.value)}
            className="text-lg h-12"
            required
          />
        </motion.div>

        {/* Email */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Label htmlFor="email" className="text-lg font-semibold mb-3 flex items-center gap-2">
            <Mail className="w-5 h-5 text-yellow-500" />
            Email *
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="Ex: ion.popescu@email.com"
            value={formData.contact.email}
            onChange={(e) => updateContact('email', e.target.value)}
            className="text-lg h-12"
            required
          />
        </motion.div>

        {/* Location */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Label htmlFor="location" className="text-lg font-semibold mb-3 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-yellow-500" />
            Oraș / Locație *
          </Label>
          <Input
            id="location"
            type="text"
            placeholder="Ex: București, Sector 3"
            value={formData.contact.location}
            onChange={(e) => updateContact('location', e.target.value)}
            className="text-lg h-12"
            required
          />
        </motion.div>

        {/* Privacy Notice */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-gray-50 rounded-xl p-6 mt-8"
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Shield className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Confidențialitate</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Datele tale sunt în siguranță. Le folosim doar pentru a te contacta cu privire la oferta ta. 
                Nu partajăm informațiile tale cu terțe părți.
              </p>
            </div>
          </div>
        </motion.div>

        {/* What Happens Next */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-6"
        >
          <h3 className="font-bold text-gray-900 mb-4 text-lg">Ce urmează?</h3>
          <ul className="space-y-3 text-sm text-gray-700">
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-xs">
                1
              </div>
              <span>Vei primi un email de confirmare imediat</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-xs">
                2
              </div>
              <span>Echipa noastră te va contacta în maxim 24 de ore</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-xs">
                3
              </div>
              <span>Programăm o vizită pentru măsurători exacte (gratuit)</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-xs">
                4
              </div>
              <span>Primești oferta finală personalizată</span>
            </li>
          </ul>
        </motion.div>
      </div>
    </div>
  )
}

export default ContactInfo
