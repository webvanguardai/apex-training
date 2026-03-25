'use client'

const testimonials = [
  {
    quote: 'Alex doesn\'t let you fail. He engineers success.',
    author: 'James R.',
    title: 'Finance Director, DIFC',
  },
  {
    quote: 'I\'ve had 6 trainers in Dubai. This is the only one that actually changed my body.',
    author: 'Sarah M.',
    title: 'Business Bay',
  },
  {
    quote: 'Flew back from London for another 12-week cycle. Says everything.',
    author: 'Tom W.',
    title: 'Remote client',
  },
]

export default function Results() {
  return (
    <section id="results" className="bg-[#0A0A0A] py-24 md:py-36 overflow-hidden">
      <div className="px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 md:mb-24">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-[#D4AF6B]" />
              <span className="text-[#D4AF6B] text-xs tracking-[0.3em] uppercase">Client Proof</span>
            </div>
            <h2 className="font-display text-[clamp(50px,7vw,90px)] text-[#F5F5F5] leading-none">
              RESULTS
            </h2>
          </div>
          {/* Big stat */}
          <div className="mt-8 md:mt-0 text-right hidden md:block">
            <div className="font-display text-[100px] leading-none text-[#F5F5F5]/5">500+</div>
          </div>
        </div>

        {/* Testimonials — asymmetric, no cards */}
        <div className="flex flex-col gap-0">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={`py-12 md:py-16 border-t border-white/10 flex flex-col ${
                i === 1 ? 'md:pl-32' : i === 2 ? 'md:pl-64' : ''
              }`}
            >
              <blockquote className="font-body text-[clamp(20px,2.5vw,30px)] text-[#F5F5F5]/90 leading-snug max-w-2xl font-light">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="flex items-center gap-3 mt-6">
                <div className="w-4 h-px bg-[#D4AF6B]" />
                <span className="text-[#F5F5F5]/40 text-sm tracking-wide">
                  {t.author} — {t.title}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom accent line */}
        <div className="mt-16 h-px bg-gradient-to-r from-[#D4AF6B]/50 via-[#D4AF6B]/10 to-transparent" />
      </div>
    </section>
  )
}
