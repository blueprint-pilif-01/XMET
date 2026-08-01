const millimeterFormatter = new Intl.NumberFormat('ro-RO', {
  maximumFractionDigits: 2,
})

const squareMeterFormatter = new Intl.NumberFormat('ro-RO', {
  maximumFractionDigits: 2,
})

export const parseMillimeters = (value: unknown): number | null => {
  if (value === null || value === undefined) return null

  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : null
  }

  const numericValue = Number(String(value).replace(',', '.').trim())
  return Number.isFinite(numericValue) ? numericValue : null
}

export const formatMillimeters = (value: unknown, options: { withUnit?: boolean } = {}): string => {
  const numericValue = parseMillimeters(value)

  if (numericValue === null) {
    return value !== null && value !== undefined ? String(value) : ''
  }

  const formatted = millimeterFormatter.format(numericValue)
  return options.withUnit === false ? formatted : `${formatted} mm`
}

export const calculateAreaSquareMeters = (widthMm: unknown, heightMm: unknown, count: unknown = 1): number => {
  const width = parseMillimeters(widthMm)
  const height = parseMillimeters(heightMm)
  const quantity = Number(count)

  if (width === null || height === null || !Number.isFinite(quantity) || quantity <= 0) {
    return 0
  }

  return (width / 1000) * (height / 1000) * quantity
}

export const formatSquareMeters = (area: number, options: { withUnit?: boolean } = {}): string => {
  if (!Number.isFinite(area) || area <= 0) {
    return options.withUnit === false ? '0' : '0 m²'
  }

  const formatted = squareMeterFormatter.format(area)
  return options.withUnit === false ? formatted : `${formatted} m²`
}

export const formatDimensionPair = (width: unknown, height: unknown): string => {
  const widthLabel = formatMillimeters(width)
  const heightLabel = formatMillimeters(height)

  if (!widthLabel || !heightLabel) {
    return ''
  }

  return `${widthLabel} × ${heightLabel}`
}
