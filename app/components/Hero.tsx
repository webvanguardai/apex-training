'use client'

import { useEffect, useRef } from 'react'

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * 100
      const y = ((e.clientY - rect.top) / rect.height) * 100
      hero.style.setProperty('--mouse-x', `${x}%`)
      hero.style.setProperty('--mouse-y', `${y}%`)
    }

    hero.addEventListener('mousemove', handleMouseMove)
    return () => hero.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#0A0A0A] noise-overlay"
      style={{
        background: `
          radial-gradient(ellipse at var(--mouse-x, 50%) var(--mouse-y, 40%), rgba(212,175,107,0.04) 0%, transparent 60%),
          radial-gradient(ellipse at 20% 80%, rgba(212,175,107,0.03) 0%, transparent 50%),
          #0A0A0A
        `,
      }}
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(212,175,107,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(212,175,107,0.5) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Decorative elements */}
      <div className="absolute top-1/4 right-0 w-px h-48 bg-gradient-to-b from-transparent via-[#D4AF6B]/30 to-transparent" />
      <div className="absolute bottom-1/3 left-0 w-px h-64 bg-gradient-to-b from-transparent via-[#D4AF6B]/20 to-transparent" />
      <div className="absolute top-20 right-20 w-32 h-32 border border-[#D4AF6B]/08 rotate-45 hidden lg:block" />
      <div className="absolute bottom-32 left-16 w-16 h-16 border border-[#D4AF6B]/10 rotate-12 hidden lg:block" />

      {/* Vertical text */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-4 opacity-30">
        <div className="w-px h-24 bg-gradient-to-b from-transparent to-[#D4AF6B]" />
        <span
          className="text-[#D4AF6B] text-[10px] font-heading tracking-[0.3em] uppercase"
          style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
        >
          Dubai Marina • Est. 2014
        </span>
        <div className="w-px h-24 bg-gradient-to-t from-transparent to-[#D4AF6B]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-32 relative z-10">
        {/* Eyebrow */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-8 h-px bg-[#D4AF6B]" />
          <span className="text-[#D4AF6B] text-xs font-heading tracking-[0.3em] uppercase">
            Elite Personal Training Dubai
          </span>
        </div>

        {/* Main headline */}
        <h1 className="font-heading font-bold text-5xl md:text-7xl lg:text-8xl leading-[0.92] tracking-tight mb-8 max-w-4xl">
          <span className="block text-[#F8F8F8]">Your body is</span>
          <span className="block text-[#F8F8F8]">the project.</span>
          <span className="block mt-2" style={{
            background: 'linear-gradient(135deg, #D4AF6B 0%, #F0D090 50%, #B8933F 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Results are
          </span>
          <span className="block" style={{
            background: 'linear-gradient(135deg, #D4AF6B 0%, #F0D090 50%, #B8933F 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            the deadline.
          </span>
        </h1>

        {/* Sub headline */}
        <p className="text-[#888] text-lg md:text-xl font-body font-light max-w-xl leading-relaxed mb-12">
          Dubai&apos;s most results-driven personal training. Science-backed programs for ambitious people who don&apos;t settle for average.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 mb-16">
          <a
            href="#booking"
            className="btn-gold group inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#D4AF6B] text-[#0A0A0A] font-heading font-bold text-sm tracking-[0.15em] uppercase hover:bg-[#E8CC8A] transition-all duration-300 pulse-gold"
          >
            <span>Book Free Session</span>
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href="#transformations"
            className="btn-gold inline-flex items-center justify-center gap-3 px-8 py-4 border border-[#F8F8F8]/20 text-[#F8F8F8] font-heading font-semibold text-sm tracking-[0.15em] uppercase hover:border-[#D4AF6B]/50 hover:text-[#D4AF6B] transition-all duration-300"
          >
            See Transformations
          </a>
        </div>

        {/* Trust bar */}
        <div className="flex flex-wrap items-center gap-6 pt-8 border-t border-[#D4AF6B]/15">
          {[
            { icon: '👥', text: '500+ Clients' },
            { icon: '📅', text: '10 Years' },
            { icon: '📍', text: 'Dubai Marina' },
            { icon: '🏅', text: 'Certified NASM' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="text-sm">{item.icon}</span>
              <span className="text-[#888] text-sm font-body">{item.text}</span>
              {i < 3 && <span className="ml-6 hidden sm:block text-[#D4AF6B]/30 text-xs">·</span>}
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 animate-bounce">
        <span className="text-[#888] text-[10px] font-heading tracking-[0.3em] uppercase">Scroll</span>
        <svg className="w-4 h-4 text-[#D4AF6B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  )
}
