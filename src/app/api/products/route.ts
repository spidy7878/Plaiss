import { NextResponse } from 'next/server'
import fs from 'fs/promises'
import path from 'path'
import type { Product } from '@/lib/products'

const DATA_PATH = path.join(process.cwd(), 'data', 'products.json')

async function readProducts(): Promise<Product[]> {
  const raw = await fs.readFile(DATA_PATH, 'utf-8')
  return JSON.parse(raw)
}

async function writeProducts(products: Product[]): Promise<void> {
  await fs.writeFile(DATA_PATH, JSON.stringify(products, null, 2), 'utf-8')
}

// ─── GET /api/products ────────────────────────────────────────────────────────
// Optional query params: ?category=sofas
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')

    let products = await readProducts()

    if (category && category !== 'all-products') {
      products = products.filter((p) => p.category === category)
    }

    return NextResponse.json(products)
  } catch {
    return NextResponse.json(
      { error: 'Failed to read products' },
      { status: 500 }
    )
  }
}

// ─── POST /api/products ───────────────────────────────────────────────────────
// Body: Omit<Product, 'id'> (id is auto-generated)
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const products = await readProducts()

    // Validate required fields: name, price, category, and at least one image
    if (!body.name) {
      return NextResponse.json(
        { error: 'Missing required field: name' },
        { status: 400 }
      )
    }
    if (body.price === undefined || body.price === null) {
      return NextResponse.json(
        { error: 'Missing required field: price' },
        { status: 400 }
      )
    }
    if (!body.category) {
      return NextResponse.json(
        { error: 'Missing required field: category' },
        { status: 400 }
      )
    }
    const hasImage = (body.images && body.images.length > 0) || body.image
    if (!hasImage) {
      return NextResponse.json(
        { error: 'Missing required field: image or images' },
        { status: 400 }
      )
    }

    const newProduct: Product = {
      id: products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1,
      name: body.name.toUpperCase(),
      price: Number(body.price),
      colors: body.colors ?? [],
      // support `images` (array) and fall back to single `image`
      images: body.images || (body.image ? [body.image] : []),
      image: body.image || (body.images && body.images[0]) || '',
      isNew: body.isNew ?? false,
      category: body.category,
      subcategory: body.subcategory ?? '',
      brand: body.brand || '',
      description:
        body.description ||
        "I'm a product description. I'm a great place to add more details about your product such as sizing, material, care instructions and cleaning instructions.",
      info: body.info || '',
      sellerUrl: body.sellerUrl || '',
    }

    products.push(newProduct)
    await writeProducts(products)

    return NextResponse.json(newProduct, { status: 201 })
  } catch {
    return NextResponse.json(
      { error: 'Failed to create product' },
      { status: 500 }
    )
  }
}
