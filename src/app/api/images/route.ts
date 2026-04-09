import { NextResponse } from 'next/server'
import fs from 'fs/promises'
import path from 'path'

export async function GET() {
  try {
    const dir = path.join(process.cwd(), 'public', 'images')
    const files = await fs.readdir(dir)
    const imgs = files.filter((f) =>
      /\.(jpe?g|png|webp|avif|gif|svg)$/i.test(f)
    )
    return NextResponse.json(imgs)
  } catch {
    return NextResponse.json([], { status: 200 })
  }
}
