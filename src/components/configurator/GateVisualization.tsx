import { useEffect, useState } from 'react'
import { getRalColorById } from '../../data/ralColors'
import type { ConfiguratorData } from '../../pages/ConfiguratorPage'

interface Props {
  formData: ConfiguratorData
}

// SVG filename mapping: modelType → shape → size → spacing
const SVG_MAP: Record<string, Record<string, Record<string, Record<string, string>>>> = {
  orizontal: {
    rectangulara: {
      '40mm': {
        mica: '/lama-80mm-dreptunghiular-d1.svg',
        mare: '/lama-80mm-dreptunghiular-d2.svg',
      },
      '60mm': {
        mica: '/lama-80mm-dreptunghiular-d1.svg',
        mare: '/lama-80mm-dreptunghiular-d2.svg',
      },
      '100mm': {
        mica: '/lama-100-dreptunghiular-d1.svg',
        mare: '/lama-100-dreptunghiular-d2.svg',
      },
      '160mm': {
        mica: '/lama-150-dreptunghiular-d1.svg',
        mare: '/lama-150-dreptunghiular-d2.svg',
      },
    },
    jaluzea: {
      '': {
        mica: '/lama-100-romboid-d1.svg',
        mare: '/lama-100-romboid-d1.svg',
      },
    },
  },
  vertical: {
    rectangulara: {
      '40mm': {
        mica: '/vertical-40mm-mica.png',
        mare: '/vertical-40mm-mare.png',
      },
      '100mm': {
        mica: '/vertical-100mm-mica.png',
        mare: '/vertical-100mm-mare.png',
      },
      '160mm': {
        mica: '/vertical-160mm-mica.png',
        mare: '/vertical-160mm-mare.png',
      },
    },
    jaluzea: {
      '': {
        mica: '/vertical-jaluzea.png',
        mare: '/vertical-jaluzea.png',
      },
    },
  },
}

const VERTICAL_FALLBACK = '/verticaldefault.jpeg'

const GateVisualization = ({ formData }: Props) => {
  const [originalSvg, setOriginalSvg] = useState<string>('')
  const [directImgSrc, setDirectImgSrc] = useState<string>('')
  const [fallbackImg, setFallbackImg] = useState<string>('')
  const [isLoading, setIsLoading] = useState(true)
  const [instanceId] = useState(() => Math.random().toString(36).substr(2, 9))

  const { lamella, general } = formData
  const { modelType = 'orizontal', shape, size, spacing } = lamella
  const selectedColor = getRalColorById(general.color)

  const getSvgFilename = (): string => {
    try {
      return (
        SVG_MAP[modelType]?.[shape]?.[size]?.[spacing] ||
        '/lama-80mm-dreptunghiular-d1.svg'
      )
    } catch {
      return '/lama-80mm-dreptunghiular-d1.svg'
    }
  }

  // Ensure all IDs in the SVG are unique to this instance
  const makeIdsUnique = (svgContent: string, suffix: string): string => {
    let newSvg = svgContent
    
    // 1. Find all IDs defined in the SVG
    const idRegex = /id="([^"]+)"/g
    const ids = new Set<string>()
    let match
    while ((match = idRegex.exec(svgContent)) !== null) {
      ids.add(match[1])
    }

    // 2. Replace definitions and references for each ID
    ids.forEach(id => {
      // Replace ID definition
      // We use a more specific regex to avoid replacing substrings of other IDs
      const idDefRegex = new RegExp(`id="${id}"`, 'g')
      newSvg = newSvg.replace(idDefRegex, `id="${id}-${suffix}"`)

      // Replace url(#id) references
      const urlRefRegex = new RegExp(`url\\(#${id}\\)`, 'g')
      newSvg = newSvg.replace(urlRefRegex, `url(#${id}-${suffix})`)

      // Replace xlink:href="#id" references
      const hrefRefRegex = new RegExp(`xlink:href="#${id}"`, 'g')
      newSvg = newSvg.replace(hrefRefRegex, `xlink:href="#${id}-${suffix}"`)
    })

    return newSvg
  }

  // Color the SVG: Keep everything (posts, frames, etc) but only color the lamellas
  const colorSvg = (svg: string, hexColor: string): string => {
    const parser = new DOMParser()
    const doc = parser.parseFromString(svg, 'image/svg+xml')

    // Get the SVG root element and ensure it displays fully
    const svgElement = doc.querySelector('svg')
    if (svgElement) {
      // Set preserveAspectRatio to ensure entire gate is visible
      svgElement.setAttribute('preserveAspectRatio', 'xMidYMid meet')
      // Set width/height to 100% to fill the container
      svgElement.setAttribute('width', '100%')
      svgElement.setAttribute('height', '100%')
    }

    // 1. Handle CSS Classes in <style> tags
    const styleElements = doc.querySelectorAll('style')
    styleElements.forEach((styleEl) => {
      let cssText = styleEl.textContent || ''

      // DON'T hide gradients - keep posts and frames visible!
      // Only replace lamella colors (solid grays) with the selected color

      // Regex to find solid hex color fills
      const solidFillPattern = /(fill:\s*)(#[0-9a-fA-F]{3,6})([^;}]*)/g

      cssText = cssText.replace(solidFillPattern, (match, prefix, color, suffix) => {
        const colorLower = color.toLowerCase()

        // Color lamella colors (grays) - include range for better coverage
        if (
          colorLower === '#4d4d4d' ||
          colorLower === '#6b6b6b' ||
          colorLower === '#464545' ||
          colorLower === '#2b2b2b' ||
          colorLower === '#1c1818' ||
          colorLower === '#2c2c2c' ||
          colorLower === '#333333' ||
          colorLower === '#1a1a1a' ||
          colorLower === '#262626' ||
          colorLower === '#808080' ||
          // Range for mid-grays (3-6 in first digit)
          (colorLower.match(/^#[3-6][0-9a-f]{5}$/i))
        ) {
          return `${prefix}${hexColor}${suffix}`
        }

        // Keep everything else unchanged (posts, frames, etc.)
        return match
      })

      styleEl.textContent = cssText
    })

    // 2. Handle inline attributes on elements
    // Select all common shape elements
    const shapes = doc.querySelectorAll('rect, path, polygon, circle, ellipse, line, polyline')
    shapes.forEach(element => {
      const shape = element as HTMLElement
      const fill = shape.getAttribute('fill')
      const style = shape.getAttribute('style')

      // If element has inline style with fill
      if (style && style.includes('fill')) {
        // DON'T hide gradients! Keep them as is
        if (!style.includes('url(')) {
          // Check for hex color in style
          const match = style.match(/fill:\s*(#[0-9a-fA-F]{3,6})/)
          if (match) {
            const color = match[1].toLowerCase()
            if (
              color === '#4d4d4d' ||
              color === '#6b6b6b' ||
              color === '#464545' ||
              color === '#2b2b2b' ||
              color === '#1c1818' ||
              color === '#2c2c2c' ||
              color === '#333333' ||
              color === '#1a1a1a' ||
              color === '#262626' ||
              color === '#808080' ||
              (color.match(/^#[3-6][0-9a-f]{5}$/i))
            ) {
              shape.setAttribute('style', style.replace(/fill:\s*#[0-9a-fA-F]{3,6}/, `fill: ${hexColor}`))
            }
          }
        }
      }
      // If element has fill attribute
      else if (fill) {
        // DON'T hide gradients! Keep them as is
        if (fill.startsWith('#')) {
          const color = fill.toLowerCase()
          if (
            color === '#4d4d4d' ||
            color === '#6b6b6b' ||
            color === '#464545' ||
            color === '#2b2b2b' ||
            color === '#1c1818' ||
            color === '#2c2c2c' ||
            color === '#333333' ||
            color === '#1a1a1a' ||
            color === '#262626' ||
            color === '#808080' ||
            (color.match(/^#[3-6][0-9a-f]{5}$/i))
          ) {
            shape.setAttribute('fill', hexColor)
          }
        }
        // Keep gradients and other fills as is
      }
    })

    const serializer = new XMLSerializer()
    return serializer.serializeToString(doc)
  }

  // Load and update SVG when configuration changes
  useEffect(() => {
    const loadAsset = async () => {
      setIsLoading(true)
      setFallbackImg('')
      setDirectImgSrc('')
      setOriginalSvg('')
      try {
        const filename = getSvgFilename()
        const encodedUrl = encodeURI(filename)

        // PNG/JPG files: show directly as <img>, no XML parsing needed
        if (/\.(png|jpe?g|webp)$/i.test(filename)) {
          const response = await fetch(encodedUrl, { method: 'HEAD' })
          if (!response.ok) throw new Error('Image not found')
          setDirectImgSrc(encodedUrl)
          return
        }

        // SVG files: fetch, parse, recolor
        const response = await fetch(encodedUrl)
        if (!response.ok) throw new Error('Failed to load SVG')

        let svgText = await response.text()
        svgText = makeIdsUnique(svgText, instanceId)

        let finalSvg = svgText

        if (selectedColor?.hex) {
          finalSvg = colorSvg(svgText, selectedColor.hex)
        } else {
          const parser = new DOMParser()
          const doc = parser.parseFromString(svgText, 'image/svg+xml')
          const svgElement = doc.querySelector('svg')
          if (svgElement) {
            svgElement.setAttribute('preserveAspectRatio', 'xMidYMid meet')
            svgElement.setAttribute('width', '100%')
            svgElement.setAttribute('height', '100%')
          }
          const serializer = new XMLSerializer()
          finalSvg = serializer.serializeToString(doc)
        }

        setOriginalSvg(finalSvg)

      } catch (error) {
        console.error('Error loading visualization:', error)
        if (modelType === 'vertical') {
          setFallbackImg(VERTICAL_FALLBACK)
        }
      } finally {
        setIsLoading(false)
      }
    }

    loadAsset()
  }, [modelType, shape, size, spacing, general.color, instanceId])

  return (
    <div className="gate-visualization-container w-full h-full bg-white flex items-center justify-center">
      {isLoading ? (
        <div className="flex items-center justify-center h-full">
          <div className="w-12 h-12 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : originalSvg ? (
        <div
          className="w-full h-full flex items-center justify-center"
          dangerouslySetInnerHTML={{ __html: originalSvg }}
        />
      ) : directImgSrc ? (
        <img
          src={directImgSrc}
          alt="Vizualizare Gard"
          className="w-full h-full object-contain block"
          style={{ maxWidth: '100%', maxHeight: '100%' }}
        />
      ) : fallbackImg ? (
        <img
          src={fallbackImg}
          alt="Vizualizare Gard Vertical"
          className="w-full h-full object-contain block"
          style={{ maxWidth: '100%', maxHeight: '100%' }}
        />
      ) : (
        <div className="text-gray-500 text-center flex items-center justify-center h-full">
          <p className="text-sm">Nu s-a putut încărca vizualizarea</p>
        </div>
      )}
    </div>
  )
}

export default GateVisualization
