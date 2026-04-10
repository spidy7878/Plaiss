import { section } from 'framer-motion/client'
import Link from 'next/link'

export function CategoriesSection() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 mt-12 border-t border-b border-black">
      {/* All Furnitures Card */}
      <Link href="/furniture" className="relative min-h-105 bg-[#f8f6f3]">
        <h2 className="absolute top-8 left-8 text-2xl font-light text-black z-20">
          Furnitures
        </h2>
        <p
          className="absolute left-8 z-20 w-[65%] md:w-1/2 text-sm md:text-base text-black/90 bottom-6 md:bottom-auto md:top-[25%] md:-translate-y-1/2"
          style={{
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          Explore modern, timeless, and <br /> functional pieces for every room.
        </p>
        <div className="absolute inset-0">
          <img
            src="/purple chair - bg.avif"
            alt="All Furnitures"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute right-6 bottom-6 z-20">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-black"
          >
            <path d="M7 7L17 17M17 17H7M17 7V17" />
          </svg>
        </div>
      </Link>

      {/* All Planters Card */}
      <Link
        href="/plants"
        className="relative min-h-105 bg-[#f8f6f3] md:border-r border-black"
      >
        <h2 className="absolute top-8 left-8 text-2xl font-light text-black z-20">
          Plants
        </h2>
        <p
          className="absolute left-8 z-20 w-[65%] md:w-1/2 text-sm md:text-base text-black/90 bottom-6 md:bottom-auto md:top-[28%] md:-translate-y-1/2"
          style={{
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          Bring your space to life <br />
          with indoor greenery &amp; <br className="hidden md:block" /> plant
          styling ideas.
        </p>
        <div className="absolute inset-0">
          <img
            src="/106.avif"
            alt="All Planters"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute right-6 bottom-6 z-20">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-black"
          >
            <path d="M7 7L17 17M17 17H7M17 7V17" />
          </svg>
        </div>
      </Link>
    </section>
  )
}
