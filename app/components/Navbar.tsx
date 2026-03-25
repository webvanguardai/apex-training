'use client'

import { useEffect, useState } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#0A0A0A]/95 backdrop-blur-sm border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <div className="flex items-center justify-between px-6 md:px-12 py-5">
        <a href="#" className="font-display text-2xl tracking-widest text-[#F5F5F5]">
          APEX
        </a>
        <div className="hidden md:flex items-center gap-10 text-sm tracking-widest uppercase text-[#F5F5F5]/60">
          <a href="#method" className="hover:text-[#F5F5F5] transition-colors">Method</a>
          <a href="#services" className="hover:text-[#F5F5F5] transition-colors">Services</a>
          <a href="#results" className="hover:text-[#F5F5F5] transition-colors">Results</a>
          <a
            href="#book"
            className="btn-apex bg-[#D4AF6B] text-[#0A0A0A] px-6 py-2 text-xs font-semibold tracking-widest uppercase"
          >
            <span>Book Now</span>
          </a>
        </div>
        <a
          href="#book"
          className="md:hidden btn-apex bg-[#D4AF6B] text-[#0A0A0A] px-4 py-2 text-xs font-semibold tracking-widest uppercase"
        >
          <span>Book</span>
        </a>
      </div>
    </nav>
  )
}
