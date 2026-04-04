import { NextResponse } from 'next/server'
import { getAllCategories } from '@/lib/products'

// GET /api/categories — return categories derived from products data
export async function GET() {
  try {
    const categories = await getAllCategories()
    return NextResponse.json(categories)
  } catch (err) {
    console.error('Failed to GET /api/categories', err)
    return NextResponse.json(
      { error: 'Failed to read categories' },
      { status: 500 }
    )
  }
}
