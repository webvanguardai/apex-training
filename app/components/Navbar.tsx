'use client'

import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Results', href: '#transformations' },
    { label: 'Locations', href: '#locations' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#D4AF6B]/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-4">
          {/* Logo */}
          <a href="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 relative flex items-center justify-center">
              <div className="absolute inset-0 border border-[#D4AF6B] rotate-45 group-hover:rotate-[90deg] transition-transform duration-500" />
              <span className="text-[#D4AF6B] text-xs font-heading font-bold relative z-10">A</span>
            </div>
            <span
              className="font-heading font-bold text-lg tracking-[0.15em] text-[#F8F8F8]"
              style={{ letterSpacing: '0.15em' }}
            >
              APEX TRAINING
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-body text-[#888] hover:text-[#D4AF6B] transition-colors duration-300 tracking-wide uppercase"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#booking"
              className="btn-gold px-6 py-2.5 text-sm font-heading font-semibold tracking-wider uppercase border border-[#D4AF6B] text-[#D4AF6B] hover:bg-[#D4AF6B] hover:text-[#0A0A0A] transition-all duration-300"
            >
              Book Free Session
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-0.5 bg-[#F8F8F8] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 bg-[#F8F8F8] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-[#F8F8F8] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden transition-all duration-500 overflow-hidden ${
          menuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        } bg-[#0A0A0A]/98 border-t border-[#D4AF6B]/10`}
      >
        <div className="px-6 py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-body text-[#888] hover:text-[#D4AF6B] transition-colors duration-300 tracking-wide uppercase"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#booking"
            className="mt-2 text-center py-3 text-sm font-heading font-semibold tracking-wider uppercase border border-[#D4AF6B] text-[#D4AF6B] hover:bg-[#D4AF6B] hover:text-[#0A0A0A] transition-all duration-300"
            onClick={() => setMenuOpen(false)}
          >
            Book Free Session
          </a>
        </div>
      </div>
    </nav>
  )
}
