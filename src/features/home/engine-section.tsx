'use client'

import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Small SVG icon components used by the feature cards
function CameraIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden
      {...props}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 7h3l2-2h6l2 2h3v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"
      />
      <circle cx="12" cy="13" r="3" />
    </svg>
  )
}

function CartIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden
      {...props}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 3h2l.4 2M7 13h10l4-8H5.4"
      />
      <circle cx="10" cy="20" r="1" />
      <circle cx="18" cy="20" r="1" />
    </svg>
  )
}

function EyeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden
      {...props}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"
      />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

function CardIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden
      {...props}
    >
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M2 10h20" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Card({
  title,
  desc,
  icon: Icon,
}: {
  title: string
  desc: string
  icon: (props: React.SVGProps<SVGSVGElement>) => React.ReactElement
}) {
  return (
    <div className="p-6 rounded-xl bg-white/5 border border-white/5 backdrop-blur-sm">
      <div className="w-10 h-10 mb-4 text-white">
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-white font-semibold mb-2">{title}</h3>
      <p className="text-white/80 text-sm">{desc}</p>
    </div>
  )
}

export function EngineSection() {
  const [emailModalOpen, setEmailModalOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current
        .play()
        .catch((e) => console.log('Video autoplay blocked:', e))
    }
  }, [])

  const validateEmail = (val: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateEmail(email)) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setSubmitted(true)
    setEmailModalOpen(false)
  }

  return (
    <section className="relative w-full min-h-[110vh] overflow-hidden flex items-center justify-center rounded-3xl">
      {/* Background Video — always present */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover rounded-3xl"
      >
        <source
          src="/videos/Video Ad for AI _ SaaS Product _ Doks.AI.mp4"
          type="video/mp4"
        />
      </video>

      {/* Dark Blurry Overlay + Content — hidden after submission */}
      <AnimatePresence>
        {!submitted && (
          <motion.div
            className="absolute inset-0 bg-[#0b1120]/80 backdrop-blur-sm rounded-3xl"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!submitted && (
          <motion.div
            className="relative z-10 w-full px-6 py-24"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
          >
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              {/* Left column: hero, image, text, button */}
              <div className="flex flex-col items-center">
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-white tracking-tight leading-tight mb-6 text-center lg:text-left w-full lg:w-auto">
                  See Plaiss in action
                </h2>

                <video
                  ref={videoRef}
                  src="/videos/download.mp4"
                  className="w-full aspect-auto rounded-lg mb-6 shadow-xl border border-white/5"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                />

                <p className="text-sm text-white/80 max-w-xl leading-relaxed mb-6 text-center">
                  Your space is a reflection of who you are. That’s why every
                  decision deserves clarity, confidence, and precision — not
                  guesswork. Experience your choices in your own room before
                  making them yours.
                </p>

                <div className="relative inline-block">
                  <div className="absolute -inset-2 bg-green-500/40 rounded-full blur-2xl opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
                  <button
                    onClick={() => setEmailModalOpen(true)}
                    className="relative px-6 py-3 rounded-full bg-white text-gray-900 font-medium shadow hover:bg-white/95 transition"
                  >
                    Join Waitlist
                  </button>
                </div>
              </div>

              {/* Right column: four feature cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-16 lg:mt-24">
                <Card
                  title="Capture Your Room"
                  desc="Take a photo of your space and let us understand your style and requirements instantly."
                  icon={CameraIcon}
                />
                <Card
                  title="Visualize Your Cart"
                  desc="See how your selected products will look in your actual room before you buy."
                  icon={CartIcon}
                />
                <Card
                  title="Preview Your New Room"
                  desc="Experience a realistic view of your transformed space with your chosen products."
                  icon={EyeIcon}
                />
                <Card
                  title="Fast & Easy Checkout"
                  desc="Complete your purchase quickly and seamlessly with a smooth checkout experience."
                  icon={CardIcon}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Email Modal Overlay (portal-less, inside section) */}
      <AnimatePresence>
        {emailModalOpen && (
          <motion.div
            className="absolute inset-0 z-20 flex items-center justify-center rounded-3xl backdrop-blur-xl bg-white/10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) setEmailModalOpen(false)
            }}
          >
            {/* Close button */}
            <button
              className="absolute top-6 right-8 w-11 h-11 flex items-center justify-center rounded-full bg-lime-300 text-black text-2xl font-bold shadow-lg hover:bg-black hover:text-white hover:scale-105 active:scale-95 transition-all duration-200"
              onClick={() => setEmailModalOpen(false)}
              aria-label="Close"
              type="button"
              style={{ lineHeight: 1 }}
            >
              &times;
            </button>

            <motion.form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4 w-full max-w-xs px-4"
              initial={{ y: 32, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 32, opacity: 0 }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 26,
                delay: 0.05,
              }}
              onMouseDown={(e) => e.stopPropagation()}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setError('')
                }}
                placeholder="Enter your email"
                className="w-full px-5 py-4 rounded-full bg-white/90 text-black text-sm font-medium placeholder:text-black/40 focus:outline-none focus:ring-2 focus:ring-lime-300 transition"
                autoFocus
              />
              {error && (
                <p className="text-red-400 text-xs text-center -mt-2">
                  {error}
                </p>
              )}
              <button
                type="submit"
                className="w-full py-4 rounded-full bg-lime-300 text-black text-sm font-semibold tracking-wide hover:bg-black hover:text-white hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg"
              >
                Submit
              </button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
