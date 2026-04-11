'use client'

import { useEffect, useState } from 'react'
import { HeroSearchBar } from '@/components/HeroSearchBar'

export function HeroSection() {
  const slides = ['/images/home10.jpeg', '/images/home3.png']
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000)
    return () => clearInterval(t)
  }, [slides.length])

  return (
    <section className="relative flex flex-col items-center justify-center min-h-[60vh] sm:min-h-[75vh] md:min-h-[82vh] mt-36 sm:mt-20 lg:mt-27 mx-auto w-[92vw] rounded-2xl">
      {/* Slideshow background: crossfading images */}
      <div className="absolute inset-0 rounded-2xl overflow-hidden">
        {slides.map((s, i) => (
          <img
            key={s}
            src={s}
            alt={`hero-${i}`}
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000"
            style={{
              opacity: i === index ? 1 : 0,
              objectPosition: 'center 35%',
            }}
          />
        ))}
      </div>

      {/* Gradient Overlay to improve text visibility */}
      <img
        src="images/gradient.svg"
        alt="Gradient Overlay"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none translate-y-32 scale-110"
      />
      <div className="absolute inset-0 bg-black/10 rounded-2xl" />

      <div
        className="relative z-10 flex items-center justify-center text-center w-full h-full"
        style={{ minHeight: '14rem' }}
      >
        <img
          src="images/title.svg"
          alt="Plaiss Logo"
          className="block w-full max-w-[92vw] h-auto drop-shadow-2xl select-none pointer-events-none"
          style={{
            maxHeight: '36rem',
            minHeight: '14rem',
            objectFit: 'contain',
            transform: 'translateY(-6%)',
          }}
        />
        <div className="absolute left-0 w-full flex flex-col items-center justify-center gap-5 px-4 top-[88%] sm:top-[75%] transform -translate-y-1/2">
          <p className="text-white text-sm sm:text-base md:text-2xl font-regular tracking-wider pointer-events-none">
            Shop Furniture & Plants for Your Space
            <br />
            <strong className="font-bold">
              Discover curated pieces for every room - and preview them in your
              home <span className="block sm:inline">before you buy.</span>
            </strong>
          </p>
          <HeroSearchBar />
        </div>
      </div>
    </section>
  )
}
