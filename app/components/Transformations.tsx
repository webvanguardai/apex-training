'use client'

export default function Transformations() {
  const testimonials = [
    {
      quote: "Alex changed the way I look at fitness entirely. I came in overweight and frustrated with years of failed gym attempts. 16 weeks later — 18kg down, body fat from 28% to 14%. I wake up at 5:30AM now because I want to. The man delivers.",
      name: 'Marcus T.',
      result: '-18kg · -14% Body Fat',
      duration: '16 Weeks',
      role: 'Finance Director, DIFC',
      stars: 5,
    },
    {
      quote: "I hired Alex as a post-marathon strength coach. Within 3 months my power numbers improved by 22%, my injury rate dropped to zero, and I PR'd at the Dubai Run. His approach is methodical, data-driven, and completely personalised. Worth every dirham.",
      name: 'Priya S.',
      result: '+22% Power Output · 0 Injuries',
      duration: '3 Months',
      role: 'Surgeon & Endurance Athlete',
      stars: 5,
    },
    {
      quote: "I'd tried every PT in Dubai Marina. Most give you a template and count reps. Alex actually engineers your transformation. I went from 73kg feeling soft to 78kg of visible muscle. My wife thought I was using something — I was using Alex's system.",
      name: 'James K.',
      result: '+5kg Lean Muscle',
      duration: '20 Weeks',
      role: 'Tech Entrepreneur, Marina',
      stars: 5,
    },
  ]

  return (
    <section id="transformations" className="relative py-28 bg-[#0A0A0A] overflow-hidden">
      {/* Decorative lines */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-px h-64 bg-gradient-to-b from-transparent via-[#D4AF6B]/20 to-transparent" />
      <div className="absolute right-0 top-1/3 w-px h-48 bg-gradient-to-b from-transparent via-[#D4AF6B]/15 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-8 h-px bg-[#D4AF6B]" />
            <span className="text-[#D4AF6B] text-xs font-heading tracking-[0.3em] uppercase">Real Results</span>
            <div className="w-8 h-px bg-[#D4AF6B]" />
          </div>
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-[#F8F8F8] leading-tight">
            Transformations that{' '}
            <span style={{
              background: 'linear-gradient(135deg, #D4AF6B 0%, #F0D090 50%, #B8933F 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              speak for themselves
            </span>
          </h2>
          <p className="text-[#888] text-base font-body mt-4 max-w-lg mx-auto">
            500+ clients. Every one of them had a different starting point. All of them have a different ending.
          </p>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="testimonial-card relative p-8 flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: t.stars }).map((_, si) => (
                  <svg key={si} viewBox="0 0 16 16" fill="#D4AF6B" className="w-3.5 h-3.5">
                    <path d="M8 1.5l1.7 3.45 3.8.55-2.75 2.68.65 3.8L8 10.3l-3.4 1.78.65-3.8L2.5 5.5l3.8-.55z"/>
                  </svg>
                ))}
              </div>

              {/* Quote mark */}
              <div className="text-[#D4AF6B]/20 font-heading text-7xl leading-none mb-2 -mt-2 select-none">&ldquo;</div>

              {/* Quote */}
              <blockquote className="text-[#F8F8F8]/80 text-sm font-body leading-relaxed flex-grow mb-8">
                {t.quote}
              </blockquote>

              {/* Result badge */}
              <div className="mb-6">
                <div className="inline-flex items-center gap-2 bg-[#D4AF6B]/08 border border-[#D4AF6B]/20 px-3 py-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF6B]" />
                  <span className="text-[#D4AF6B] text-xs font-heading font-semibold tracking-wider">
                    {t.result}
                  </span>
                </div>
              </div>

              {/* Name & info */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-heading font-bold text-[#F8F8F8] text-sm">{t.name}</p>
                  <p className="text-[#888] text-xs font-body mt-0.5">{t.role}</p>
                </div>
                <div className="text-right">
                  <p className="text-[#D4AF6B]/70 text-xs font-heading font-semibold tracking-wider uppercase">{t.duration}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-14">
          <a
            href="#booking"
            className="btn-gold inline-flex items-center gap-3 px-8 py-4 bg-[#D4AF6B] text-[#0A0A0A] font-heading font-bold text-sm tracking-[0.15em] uppercase hover:bg-[#E8CC8A] transition-all duration-300"
          >
            Start Your Transformation
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
