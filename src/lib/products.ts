import fs from 'fs/promises'
import path from 'path'

// Re-export shared types & utilities so server code can import from one place
export type { Product, Category } from './product-types'
export { toTitleCase, toSlug } from './product-types'

import type { Product, Category } from './product-types'
import { toTitleCase, toSlug } from './product-types'

// ─── Data access (server-side only) ──────────────────────────────────────────
const DATA_PATH = path.join(process.cwd(), 'data', 'products.json')

/**
 * Read all products from the JSON data file.
 * This runs on the server at build/request time.
 */
export async function getAllProducts(): Promise<Product[]> {
  const raw = await fs.readFile(DATA_PATH, 'utf-8')
  return JSON.parse(raw)
}

/**
 * Get a single product by its category slug and product name slug.
 */
export async function getProductBySlug(
  categorySlug: string,
  productSlug: string
): Promise<Product | undefined> {
  const products = await getAllProducts()
  return products.find(
    (p) =>
      p.category === categorySlug &&
      toSlug(p.name) === productSlug.toLowerCase()
  )
}

/**
 * Get related products in the same category, excluding the given product.
 */
export async function getRelatedProducts(
  product: Product,
  limit = 4
): Promise<Product[]> {
  const products = await getAllProducts()
  return products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, limit)
}

/**
 * Get all unique category slugs derived from products.
 */
export async function getAllCategories(): Promise<Category[]> {
  // Desired ordered categories for the site's navigation.
  // Note: map friendly display labels to the actual product category slugs.
  const ordered: { slug: string; label?: string }[] = [
    { slug: 'all-products', label: 'All Products' },
    { slug: 'furniture' },
    { slug: 'outdoor' },
    { slug: 'plants' },
    { slug: 'lighting', label: 'Lighting' },
    { slug: 'decor' },
    { slug: 'textiles-bedding', label: 'Textiles & Bedding' },
    { slug: 'rugs' },
    { slug: 'kitchen' },
    { slug: 'shop-by-room', label: 'Shop By Room' },
  ]

  // Read products to know which category slugs exist (keeps links functional).
  const products = await getAllProducts()
  const available = new Set(products.map((p) => p.category))

  // Always include 'all-products' first, then include only categories from the
  // ordered list so the header shows exactly the items you asked for.
  return ordered
    .filter((item) => item.slug === 'all-products' || available.has(item.slug))
    .map((item) => ({
      label: item.label ?? toTitleCase(item.slug),
      slug: item.slug,
    }))
}
