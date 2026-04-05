// Mapping of category slug -> allowed subcategory slugs (used by the admin UI)
export const SUBCATEGORIES: Record<string, string[]> = {
  furniture: [
    'sofas',
    'corner-sofas',
    'tv-stands',
    'coffee-tables',
    'end-side-tables',
    'lounge-chairs',
    'sofa-beds',
    'storage',
  ],
  outdoor: ['outdoor', 'patio-sets', 'outdoor-tables', 'garden-chairs'],
  plants: [
    'low-light',
    'desk-plants',
    'large-plants',
    'succulents',
    'planters',
  ],
  lighting: ['pendants', 'floor-lamps', 'wall-lights'],
  decor: ['mirrors', 'wall-art', 'vases', 'clocks'],
  'textiles-bedding': ['duvet-covers', 'sheets', 'pillows', 'throws'],
  rugs: ['area-rugs', 'runner-rugs', 'round-rugs'],
  kitchen: ['kitchen-chairs', 'kitchen-tables', 'islands'],
  'shop-by-room': ['living-room', 'bedroom', 'kitchen'],
}

export function getSubcategories(category?: string): string[] {
  if (!category) return []
  return SUBCATEGORIES[category] ?? []
}

export default getSubcategories
