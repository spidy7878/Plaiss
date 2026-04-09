'use client'

import { HeroSearchBar } from '@/components/HeroSearchBar'

export function HeroSection() {
  const heroSrc = '/images/home3.png'

  return (
    <section className="relative flex flex-col items-center justify-center min-h-[60vh] sm:min-h-[75vh] md:min-h-[82vh] mt-20 lg:mt-27 mx-auto w-[92vw] rounded-2xl">
      {/* Slideshow background: crossfading images */}
      <div className="absolute inset-0 rounded-2xl overflow-hidden">
        <img
          src={heroSrc}
          alt="hero"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: 'center 35%' }}
        />
      </div>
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
        <div
          className="absolute left-0 w-full flex flex-col items-center justify-center gap-5 px-4"
          style={{ top: '75%', transform: 'translateY(-50%)' }}
        >
          <p className="text-white text-sm sm:text-base md:text-2xl font-regular tracking-wider pointer-events-none">
            Upload a photo, review it, and replace items with real products.
            <br />
            <strong className="font-bold">
              There&apos;s no place like Plaiss.
            </strong>
          </p>
          <HeroSearchBar />
        </div>
      </div>
    </section>
  )
}
