'use client'

import { useState } from 'react'
import Link from 'next/link'

export function FooterSection() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [checked, setChecked] = useState(false)
  const [error, setError] = useState('')

  const isValidEmail = (value: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="relative w-full min-h-125 flex flex-col overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1600&q=80')",
        }}
      />
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Content */}
      <div className="relative z-10 w-full flex flex-col flex-1 px-6 md:px-10 pt-14 pb-8">
        {/* Top Row */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between w-full gap-8">
          {/* Logo and Newsletter Heading */}
          <div className="flex flex-col">
            <div
              className="relative w-full max-w-[92vw]"
              style={{ minHeight: 'clamp(50px, 12vw, 160px)' }}
            >
              <img
                src="/images/title.svg"
                alt="Plaiss Logo"
                className="block w-full h-auto drop-shadow-2xl select-none pointer-events-none absolute left-0 md:-left-[6%] top-1/2 -translate-y-1/2"
                style={{
                  width: '100%',
                  maxHeight: 'clamp(320px, 40vw, 1000px)',
                  objectFit: 'contain',
                }}
              />
            </div>
            <div className="mt-16 md:mt-4">
              <h3 className="text-white text-2xl font-normal">Stay Inspired</h3>
              <p className="text-white/80 text-sm mt-1">
                Receive the latest trends to your inbox
              </p>
            </div>
          </div>

          {/* Nav Columns */}
          <div className="grid grid-cols-2 md:flex md:flex-row justify-between md:justify-start w-full lg:w-auto gap-x-8 gap-y-12 md:gap-16 pt-2">
            {/* Shop Links */}
            <ul className="flex flex-col gap-4 text-white text-sm font-light">
              <li className="hover:underline cursor-pointer">
                <Link href="/sofas" className="hover:underline">
                  Sofas
                </Link>
              </li>
              <li className="hover:underline cursor-pointer">
                <Link href="/lounge-chairs" className="hover:underline">
                  Lounge Chairs
                </Link>
              </li>
              <li className="hover:underline cursor-pointer">
                <Link href="/tables" className="hover:underline">
                  Tables
                </Link>
              </li>
              <li className="hover:underline cursor-pointer">
                <Link href="/chairs" className="hover:underline">
                  Chairs
                </Link>
              </li>
              <li className="hover:underline cursor-pointer">
                <a href="#contact" className="hover:underline">
                  Contact
                </a>
              </li>
            </ul>

            {/* Policy Links */}
            <ul className="flex flex-col gap-4 text-white text-sm font-light text-right md:text-left">
              <li className="hover:underline cursor-pointer">
                Terms &amp; Conditions
              </li>
              <li className="hover:underline cursor-pointer">Privacy Policy</li>
              <li className="hover:underline cursor-pointer">Refund Policy</li>
              <li className="hover:underline cursor-pointer">
                Shipping policy
              </li>
              <li className="hover:underline cursor-pointer">
                Accessibility statement
              </li>
              <li className="hover:underline cursor-pointer">FAQ</li>
              <li className="hover:underline cursor-pointer">
                <Link href="/about" className="hover:underline">
                  About Us
                </Link>
              </li>
              <li className="hover:underline cursor-pointer">
                <Link href="/blog" className="hover:underline">
                  Blog
                </Link>
              </li>
            </ul>

            {/* Social Links */}
            <ul className="flex flex-col gap-4 text-white text-sm font-light">
              <li className="hover:underline cursor-pointer">Facebook</li>
              <li className="hover:underline cursor-pointer">Instagram</li>
              <li className="hover:underline cursor-pointer">TikTok</li>
              <li className="hover:underline cursor-pointer">Pinterest</li>
            </ul>

            {/* Mobile Contact */}
            <div className="flex flex-col gap-2 text-white text-sm font-light mb-1 text-right md:hidden">
              <p className="text-xl font-normal mb-1">Address</p>
              <p>
                124 City Road
                <br />
                London, EC1V 2NX
                <br />
                United Kingdom
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between w-full mt-10 gap-8 relative">
          {/* Newsletter */}
          <div className="flex flex-col gap-3 max-w-sm md:order-1">
            <div className="mt-1">
              <label className="text-white text-xs mb-1 block">
                Email address <span className="text-white">*</span>
              </label>
              <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setError('')
                }}
                className={`w-full max-w-xs px-4 py-2.5 rounded-full bg-transparent border text-white placeholder:text-white/50 text-sm outline-none transition-colors ${
                  error
                    ? 'border-red-400 focus:border-red-400'
                    : 'border-white/60 focus:border-white'
                }`}
              />
              {error && (
                <p className="text-red-400 text-xs mt-1 pl-2">{error}</p>
              )}
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={checked}
                onChange={(e) => setChecked(e.target.checked)}
                className="w-4 h-4 accent-yellow-400"
              />
              <span className="text-white/80 text-xs">
                Yes, subscribe me to your newsletter.
              </span>
            </label>

            <button
              onClick={() => {
                if (!email) {
                  setError('Email address is required.')
                  return
                }
                if (!isValidEmail(email)) {
                  setError('Please enter a valid email address.')
                  return
                }
                if (!checked) {
                  setError('Please agree to subscribe.')
                  return
                }
                setError('')
                setSubscribed(true)
              }}
              className="bg-lime-300 text-black px-8 py-2.5 rounded-full text-sm font-semibold tracking-wide hover:bg-black hover:text-white hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg w-fit"
            >
              {subscribed ? 'Subscribed!' : 'Submit'}
            </button>
          </div>

          {/* Contact */}
          <div className="hidden md:flex flex-col gap-2 text-white text-sm font-light mb-1 md:absolute md:top-0 md:right-8 md:text-right md:items-end">
            <p className="text-xl font-normal mb-1">Address</p>
            {/* <p>contact@plaiss.com</p> */}
            <p>
              124 City Road
              <br />
              London, EC1V 2NX
              <br />
              United Kingdom
            </p>
          </div>

          {/* Scroll button moved below to sit next to copyright */}
        </div>

        {/* Copyright */}
        <div className="relative z-10 mt-8 pt-4 border-t border-white/20 text-white/50 text-xs">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex justify-center">
              <div className="text-center w-full md:w-auto">
                © {new Date().getFullYear()} Plaiss Ltd. All rights reserved.
              </div>
            </div>

            {/* Mobile: centered small button */}
            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors md:hidden mt-3 mx-auto"
              aria-label="Scroll to top"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </button>

            {/* Desktop/tablet: pinned to right */}
            <button
              onClick={scrollToTop}
              className="hidden md:flex w-12 h-12 rounded-full items-center justify-center text-white hover:bg-white/10 transition-colors absolute right-4 md:right-8 top-[60%] -translate-y-1/2"
              aria-label="Scroll to top"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
