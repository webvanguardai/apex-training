'use client'

import { useEffect, useRef } from 'react'

const principles = [
  {
    number: '01',
    label: 'DIAGNOSE',
    description: 'Every client starts with a full movement screen and metabolic assessment.',
  },
  {
    number: '02',
    label: 'BUILD',
    description: 'Progressive overload, periodised nutrition, tracked weekly.',
  },
  {
    number: '03',
    label: 'DELIVER',
    description: '12-week transformation cycles. Measurable. Guaranteed.',
  },
]

export default function Method() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal-item').forEach((el, i) => {
              setTimeout(() => {
                ;(el as HTMLElement).style.opacity = '1'
                ;(el as HTMLElement).style.transform = 'translateY(0)'
              }, i * 150)
            })
          }
        })
      },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="method" className="bg-[#0A0A0A] py-24 md:py-36 px-6 md:px-12 lg:px-16" ref={sectionRef}>
      {/* Asymmetric layout: label left, content right */}
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:gap-24 items-start">
          {/* Left: label (sticky on desktop) */}
          <div className="md:w-1/3 mb-16 md:mb-0 md:sticky md:top-32">
            <span className="text-[#D4AF6B] text-xs tracking-[0.3em] uppercase">How It Works</span>
            <h2 className="font-display text-[clamp(60px,8vw,100px)] text-[#F5F5F5] mt-4 leading-none">
              THE<br />SYSTEM
            </h2>
            <p className="text-[#F5F5F5]/40 text-sm mt-6 max-w-xs leading-relaxed">
              Alex Carter. Ex-professional athlete. NASM certified. 10 years building elite bodies in Dubai.
            </p>
          </div>

          {/* Right: principles list */}
          <div className="md:w-2/3 flex flex-col divide-y divide-white/10">
            {principles.map((p, i) => (
              <div
                key={i}
                className="reveal-item py-10 flex flex-col md:flex-row md:items-start gap-6 md:gap-12 transition-none"
                style={{
                  opacity: 0,
                  transform: 'translateY(30px)',
                  transition: 'opacity 0.6s ease, transform 0.6s ease',
                }}
              >
                <span className="font-display text-[#D4AF6B] text-xl opacity-60">{p.number}</span>
                <div>
                  <h3 className="font-display text-[clamp(32px,4vw,52px)] text-[#F5F5F5] tracking-wide leading-none mb-4">
                    {p.label}
                  </h3>
                  <p className="text-[#F5F5F5]/50 text-base leading-relaxed max-w-md">
                    {p.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
