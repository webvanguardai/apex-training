'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'

export default function Hero() {
  const headlineRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const el = headlineRef.current
    if (!el) return
    el.style.opacity = '0'
    el.style.transform = 'translateY(40px)'
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.style.transition = 'opacity 0.9s ease, transform 0.9s ease'
        el.style.opacity = '1'
        el.style.transform = 'translateY(0)'
      })
    })
  }, [])

  return (
    <section className="relative min-h-screen bg-[#0A0A0A] flex flex-col overflow-hidden">
      {/* Trainer image — editorial BW, right side */}
      <div className="absolute right-0 top-0 h-full w-[45%] md:w-[40%] hidden md:block">
        <Image
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80"
          alt="Alex Carter — Elite Performance Coach"
          fill
          priority
          className="object-cover object-top"
          style={{ filter: 'grayscale(100%) contrast(1.2)', opacity: 0.6 }}
        />
        {/* Gradient fade to left */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent" />
      </div>

      {/* Mobile image - background */}
      <div className="absolute inset-0 md:hidden">
        <Image
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80"
          alt="Alex Carter — Elite Performance Coach"
          fill
          priority
          className="object-cover object-top"
          style={{ filter: 'grayscale(100%) contrast(1.2)', opacity: 0.25 }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-between min-h-screen px-6 md:px-12 lg:px-16 pt-32 pb-16">
        {/* Main headline — crops off edge deliberately */}
        <div className="flex-1 flex flex-col justify-center">
          {/* Accent line */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-[#D4AF6B]" />
            <span className="text-[#D4AF6B] text-xs tracking-[0.3em] uppercase font-medium">
              Dubai · Est. 2014
            </span>
          </div>

          {/* The massive headline */}
          <h1
            ref={headlineRef}
            className="font-display text-[clamp(80px,14vw,180px)] leading-[0.88] text-[#F5F5F5] tracking-wide max-w-[70%] md:max-w-[55%]"
            style={{ lineHeight: '0.88' }}
          >
            YOUR<br />
            BODY<br />
            IS THE<br />
            <span className="text-[#D4AF6B]">PROJECT.</span>
          </h1>

          {/* Subline */}
          <p className="mt-8 text-[#F5F5F5]/50 text-sm md:text-base tracking-widest uppercase max-w-sm leading-relaxed">
            Elite personal training in Dubai.<br />
            No excuses. No shortcuts. Just results.
          </p>

          {/* CTA */}
          <div className="mt-10 flex items-center gap-6">
            <a
              href="#book"
              className="btn-apex bg-[#D4AF6B] inline-flex px-8 py-4 text-sm font-semibold tracking-widest uppercase"
            >
              <span className="text-[#0A0A0A]">Start Now</span>
            </a>
            <a
              href="#method"
              className="text-[#F5F5F5]/50 text-sm tracking-widest uppercase hover:text-[#F5F5F5] transition-colors"
            >
              See the system →
            </a>
          </div>
        </div>

        {/* Bottom stats row — integrated into hero, not a separate strip */}
        <div className="flex flex-col md:flex-row gap-8 md:gap-0 md:divide-x md:divide-white/10 pt-12 border-t border-white/10">
          <div className="md:pr-12">
            <div className="font-display text-5xl md:text-6xl text-[#F5F5F5]">500+</div>
            <div className="text-xs text-[#F5F5F5]/40 tracking-widest uppercase mt-1">Clients Transformed</div>
          </div>
          <div className="md:px-12">
            <div className="font-display text-5xl md:text-6xl text-[#F5F5F5]">10</div>
            <div className="text-xs text-[#F5F5F5]/40 tracking-widest uppercase mt-1">Years Elite Coaching</div>
          </div>
          <div className="md:pl-12">
            <div className="font-display text-5xl md:text-6xl text-[#D4AF6B]">12</div>
            <div className="text-xs text-[#F5F5F5]/40 tracking-widest uppercase mt-1">Week Transformation Cycle</div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 right-8 md:right-12 hidden md:flex flex-col items-center gap-2">
        <div className="w-px h-12 bg-[#F5F5F5]/20 relative overflow-hidden">
          <div
            className="absolute top-0 left-0 w-full bg-[#D4AF6B]"
            style={{
              height: '40%',
              animation: 'scrollIndicator 2s ease-in-out infinite',
            }}
          />
        </div>
        <span className="text-[#F5F5F5]/30 text-[10px] tracking-widest uppercase rotate-90 origin-center translate-y-6">Scroll</span>
      </div>

      <style jsx>{`
        @keyframes scrollIndicator {
          0% { transform: translateY(-100%); opacity: 0; }
          30% { opacity: 1; }
          100% { transform: translateY(300%); opacity: 0; }
        }
      `}</style>
    </section>
  )
}
