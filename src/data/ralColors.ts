export interface RalColor {
  id: string
  code: string
  name: string
  hex: string
}

export const RAL_COLORS: RalColor[] = [
  { id: 'ral7016', code: 'RAL 7016', name: 'Gri Antracit', hex: '#383E42' },
  { id: 'ral8017', code: 'RAL 8017', name: 'Maro Ciocolată', hex: '#45322E' },
  { id: 'ral9010', code: 'RAL 9010', name: 'Alb Pur', hex: '#F1ECE1' },
  { id: 'ral9005', code: 'RAL 9005', name: 'Negru Intens', hex: '#0A0A0A' },
  { id: 'ral6011', code: 'RAL 6011', name: 'Verde Reseda', hex: '#6C7C59' },
  { id: 'ral1019', code: 'RAL 1019', name: 'Bej Gri', hex: '#A4957D' },
  { id: 'stejar-auriu', code: '', name: 'Stejar Auriu', hex: '#B5762A' },
  { id: 'stejar', code: '', name: 'Stejar', hex: '#6B4423' },
  { id: 'nuc', code: '', name: 'Nuc', hex: '#3B2212' },
]

export const RAL_COLOR_MAP: Record<string, RalColor> = RAL_COLORS.reduce((acc, color) => {
  acc[color.id] = color
  return acc
}, {} as Record<string, RalColor>)

export const getRalColorById = (id: string) => RAL_COLOR_MAP[id]
