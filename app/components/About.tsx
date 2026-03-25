'use client'

import Image from 'next/image'

export default function About() {
  const credentials = [
    'NASM Certified Personal Trainer',
    'Precision Nutrition Level 1',
    'CrossFit Level 2 Coach',
    'Former Professional Athlete',
    'Strength & Conditioning Specialist',
  ]

  return (
    <section id="about" className="relative py-28 bg-[#0A0A0A] overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 left-0 w-1/2 h-px bg-gradient-to-r from-transparent to-[#D4AF6B]/20" />
      <div className="absolute bottom-0 right-0 w-1/2 h-px bg-gradient-to-l from-transparent to-[#D4AF6B]/20" />
      <div className="absolute right-0 top-1/4 w-96 h-96 rounded-full blur-3xl opacity-[0.03]" style={{ background: '#D4AF6B' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image side */}
          <div className="relative order-2 lg:order-1">
            {/* Decorative frame */}
            <div className="absolute -top-4 -left-4 w-full h-full border border-[#D4AF6B]/15 z-0" />
            <div className="absolute -bottom-4 -right-4 w-3/4 h-3/4 border border-[#D4AF6B]/08 z-0" />

            {/* Gold accent bar */}
            <div className="absolute top-0 left-0 w-1 h-24 bg-gradient-to-b from-[#D4AF6B] to-transparent z-20" />

            {/* Image */}
            <div className="relative z-10 overflow-hidden" style={{ aspectRatio: '3/4' }}>
              <Image
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80"
                alt="Alex Carter — Elite Personal Trainer Dubai"
                fill
                className="object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
              {/* Gradient overlay at bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/60 via-transparent to-transparent" />

              {/* Name tag */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-[#0A0A0A]/80 backdrop-blur-sm border border-[#D4AF6B]/20 px-4 py-3">
                  <p className="font-heading font-bold text-[#F8F8F8] text-lg">Alex Carter</p>
                  <p className="text-[#D4AF6B] text-xs font-body tracking-wider uppercase mt-0.5">
                    Head Trainer · APEX Training Dubai
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Content side */}
          <div className="order-1 lg:order-2">
            {/* Section label */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-8 h-px bg-[#D4AF6B]" />
              <span className="text-[#D4AF6B] text-xs font-heading tracking-[0.3em] uppercase">
                Meet Your Coach
              </span>
            </div>

            <h2 className="font-heading font-bold text-4xl md:text-5xl leading-tight mb-6 text-[#F8F8F8]">
              Built on{' '}
              <span style={{
                background: 'linear-gradient(135deg, #D4AF6B 0%, #F0D090 50%, #B8933F 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                discipline.
              </span>
              <br />Proven by results.
            </h2>

            {/* Philosophy quote */}
            <blockquote className="border-l-2 border-[#D4AF6B] pl-5 mb-8">
              <p className="text-[#F8F8F8] text-xl font-heading font-medium italic leading-relaxed">
                &ldquo;I don&apos;t sell motivation. I sell systems.&rdquo;
              </p>
              <cite className="text-[#888] text-sm font-body not-italic mt-2 block">— Alex Carter</cite>
            </blockquote>

            <div className="space-y-4 text-[#888] text-base font-body leading-relaxed mb-10">
              <p>
                After a decade competing at the highest levels of athletics, Alex Carter channelled his obsession for peak performance into helping others achieve extraordinary transformations.
              </p>
              <p>
                With over 500 clients across Dubai Marina, JBR, and Downtown — from CEOs to professional athletes — Alex designs individualised programs that deliver measurable results, every single time.
              </p>
              <p>
                No generic plans. No empty promises. Just science-backed training, precision nutrition, and relentless accountability.
              </p>
            </div>

            {/* Credentials */}
            <div className="space-y-3">
              {credentials.map((cred, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-4 h-4 flex items-center justify-center flex-shrink-0">
                    <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                      <path d="M3 8L6.5 11.5L13 5" stroke="#D4AF6B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <span className="text-[#F8F8F8]/80 text-sm font-body">{cred}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-10">
              <a
                href="#booking"
                className="btn-gold inline-flex items-center gap-3 px-7 py-3.5 border border-[#D4AF6B] text-[#D4AF6B] font-heading font-semibold text-sm tracking-[0.15em] uppercase hover:bg-[#D4AF6B] hover:text-[#0A0A0A] transition-all duration-300"
              >
                Start Your Transformation
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
