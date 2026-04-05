// ─── Shared Types ─────────────────────────────────────────────────────────────
// These types are safe to import from both server and client components.

export type Product = {
  id: number
  name: string
  price: number
  colors: { hex: string; name: string }[]
  // `images` supports multiple photos. Keep `image` for backwards compatibility
  images?: string[]
  image?: string
  isNew: boolean
  category: string
  subcategory?: string
  brand?: string
  description?: string
  // Additional product info entered via the admin UI
  info?: string
  // Optional external seller URL to navigate users to the seller's site
  sellerUrl?: string
}

export type Category = {
  label: string
  slug: string
}

// ─── Utility ──────────────────────────────────────────────────────────────────
export function toTitleCase(slug: string): string {
  return slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

/** Convert a product name to a URL-safe slug, e.g. "SPIDY SOFA" → "spidy-sofa" */
export function toSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
