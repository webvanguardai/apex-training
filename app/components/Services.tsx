'use client'

const services = [
  {
    index: '1',
    name: '1:1 Training',
    description: 'Five sessions per week. Your schedule, your goals, my systems.',
    price: 'From AED 3,500/month',
    tag: 'Most Popular',
  },
  {
    index: '2',
    name: 'Remote Coaching',
    description: 'Fully programmed, tracked, and adjusted weekly. Anywhere in the world.',
    price: 'From AED 1,200/month',
    tag: null,
  },
  {
    index: '3',
    name: 'Nutrition Architecture',
    description: 'Not a diet plan. A system built around your body chemistry.',
    price: 'From AED 800/month',
    tag: null,
  },
]

export default function Services() {
  return (
    <section
      id="services"
      className="bg-[#111111] py-24 md:py-36 px-6 md:px-12 lg:px-16"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header — full-bleed style */}
        <div className="mb-16 md:mb-24">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-[#D4AF6B]" />
            <span className="text-[#D4AF6B] text-xs tracking-[0.3em] uppercase">What You Get</span>
          </div>
          <h2 className="font-display text-[clamp(50px,7vw,90px)] text-[#F5F5F5] leading-none">
            SERVICES
          </h2>
        </div>

        {/* List — no cards, no borders except dividers */}
        <div className="flex flex-col">
          {services.map((s, i) => (
            <a
              key={i}
              href="#book"
              className="group flex flex-col md:flex-row md:items-center justify-between py-8 md:py-10 border-t border-white/10 last:border-b last:border-white/10 hover:bg-white/[0.02] transition-colors duration-300 cursor-pointer"
            >
              <div className="flex items-start md:items-center gap-6 md:gap-12">
                <span className="font-display text-[#F5F5F5]/15 text-5xl md:text-7xl leading-none mt-1 md:mt-0">
                  {s.index.padStart(2, '0')}
                </span>
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="font-display text-[clamp(28px,3.5vw,48px)] text-[#F5F5F5] leading-none tracking-wide group-hover:text-[#D4AF6B] transition-colors duration-300">
                      {s.name}
                    </h3>
                    {s.tag && (
                      <span className="text-[#D4AF6B] text-[10px] tracking-widest uppercase border border-[#D4AF6B]/50 px-2 py-0.5 mt-1 hidden md:inline-block">
                        {s.tag}
                      </span>
                    )}
                  </div>
                  <p className="text-[#F5F5F5]/40 text-sm md:text-base mt-2 max-w-lg leading-relaxed">
                    {s.description}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between md:justify-end gap-8 mt-4 md:mt-0 pl-16 md:pl-0">
                <span className="text-[#F5F5F5]/60 text-sm tracking-wide">{s.price}</span>
                <span className="text-[#F5F5F5]/30 group-hover:text-[#D4AF6B] group-hover:translate-x-2 transition-all duration-300 text-lg">
                  →
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* Locations line */}
        <div className="mt-16 flex items-center gap-3 text-[#F5F5F5]/25 text-xs tracking-widest uppercase">
          <div className="w-4 h-px bg-[#F5F5F5]/25" />
          Dubai Marina · JBR Beach · DIFC · Online Worldwide
        </div>
      </div>
    </section>
  )
}
