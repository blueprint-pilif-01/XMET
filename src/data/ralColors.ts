export interface RalColor {
  id: string
  code: string
  name: string
  hex: string
}

export const RAL_COLORS: RalColor[] = [
  { id: 'ral7042', code: 'RAL 7042', name: 'Gri Trafic A', hex: '#8D9295' },
  { id: 'ral7005', code: 'RAL 7005', name: 'Gri Șoarece', hex: '#6B716F' },
  { id: 'ral7016', code: 'RAL 7016', name: 'Gri Antracit', hex: '#383E42' },
  { id: 'ral9005', code: 'RAL 9005', name: 'Negru Intens', hex: '#0A0A0A' },
  { id: 'ral9006', code: 'RAL 9006', name: 'Aluminiu Alb', hex: '#A5A5A5' },
  { id: 'ral9016', code: 'RAL 9016', name: 'Alb Trafic', hex: '#F6F6F6' },
  { id: 'ral3016', code: 'RAL 3016', name: 'Roșu Coral', hex: '#A72920' },
  { id: 'ral3009', code: 'RAL 3009', name: 'Roșu Oxid', hex: '#6D3F3B' },
  { id: 'ral8003', code: 'RAL 8003', name: 'Maro Argilă', hex: '#8F4E35' },
  { id: 'ral8004', code: 'RAL 8004', name: 'Maro Cupru', hex: '#8A4B2B' },
  { id: 'ral8011', code: 'RAL 8011', name: 'Maro Nuc', hex: '#5B3A29' },
  { id: 'ral8017', code: 'RAL 8017', name: 'Maro Ciocolată', hex: '#45322E' },
  { id: 'ral8019', code: 'RAL 8019', name: 'Maro Gri', hex: '#3B3332' },
  { id: 'ral8023', code: 'RAL 8023', name: 'Maro Portocaliu', hex: '#A65E2E' },
  { id: 'ral5010', code: 'RAL 5010', name: 'Albastru Gentian', hex: '#004F9F' },
  { id: 'ral5012', code: 'RAL 5012', name: 'Albastru Deschis', hex: '#2A6AA0' },
  { id: 'ral6000', code: 'RAL 6000', name: 'Verde Patină', hex: '#316650' },
  { id: 'ral6005', code: 'RAL 6005', name: 'Verde Mușchi', hex: '#0D4027' },
]

export const RAL_COLOR_MAP: Record<string, RalColor> = RAL_COLORS.reduce((acc, color) => {
  acc[color.id] = color
  return acc
}, {} as Record<string, RalColor>)

export const getRalColorById = (id: string) => RAL_COLOR_MAP[id]
