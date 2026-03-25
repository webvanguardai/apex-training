'use client'

export default function Services() {
  const services = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
        </svg>
      ),
      title: '1-on-1 Personal Training',
      description: 'Fully personalised sessions designed around your body, your goals, and your schedule. Every rep, every set, every meal — engineered for your results.',
      features: [
        'Custom training program',
        'Form coaching & injury prevention',
        'Progress tracking & adjustments',
        'Flexible scheduling (6AM–9PM)',
      ],
      price: 'AED 350–550',
      unit: 'per session',
      badge: 'Most Popular',
      highlight: true,
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0H3" />
        </svg>
      ),
      title: 'Online Coaching',
      description: 'World-class training from anywhere in the world. Full remote programming, weekly check-ins, and direct WhatsApp access to Alex.',
      features: [
        'Monthly training plan',
        'Weekly video check-in calls',
        'WhatsApp support & accountability',
        'Nutrition guidelines included',
      ],
      price: 'AED 1,200–2,000',
      unit: 'per month',
      badge: null,
      highlight: false,
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0012 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 01-2.031.352 5.988 5.988 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.97zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.989 5.989 0 01-2.031.352 5.989 5.989 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L5.25 4.97z" />
        </svg>
      ),
      title: 'Nutrition Planning',
      description: 'Precision nutrition strategies tailored to your lifestyle. No fad diets — just sustainable eating that fuels performance and accelerates results.',
      features: [
        'Full dietary assessment',
        'Custom macro targets',
        'Dubai restaurant dining guide',
        'Monthly plan reviews',
      ],
      price: 'AED 800–1,500',
      unit: 'per month',
      badge: null,
      highlight: false,
    },
  ]

  return (
    <section id="services" className="relative py-28 bg-[#0D0D0D] overflow-hidden">
      <div className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(212,175,107,1) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,107,1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-8 h-px bg-[#D4AF6B]" />
            <span className="text-[#D4AF6B] text-xs font-heading tracking-[0.3em] uppercase">What We Offer</span>
            <div className="w-8 h-px bg-[#D4AF6B]" />
          </div>
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-[#F8F8F8] leading-tight">
            Training Built for{' '}
            <span style={{
              background: 'linear-gradient(135deg, #D4AF6B 0%, #F0D090 50%, #B8933F 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Elite Results
            </span>
          </h2>
          <p className="text-[#888] text-base font-body mt-4 max-w-lg mx-auto">
            Every program is precision-engineered. Cookie-cutter plans are for cookie-cutter results.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div
              key={i}
              className={`service-card relative flex flex-col p-8 border ${
                service.highlight
                  ? 'border-[#D4AF6B]/40 bg-gradient-to-b from-[#D4AF6B]/05 to-transparent'
                  : 'border-[#F8F8F8]/08 bg-[#141414]'
              }`}
            >
              {/* Badge */}
              {service.badge && (
                <div className="absolute -top-3 left-6">
                  <span className="bg-[#D4AF6B] text-[#0A0A0A] text-xs font-heading font-bold tracking-wider uppercase px-3 py-1">
                    {service.badge}
                  </span>
                </div>
              )}

              {/* Icon */}
              <div className={`mb-6 ${service.highlight ? 'text-[#D4AF6B]' : 'text-[#888]'}`}>
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="font-heading font-bold text-xl text-[#F8F8F8] mb-3">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-[#888] text-sm font-body leading-relaxed mb-6 flex-grow">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2.5 mb-8">
                {service.features.map((feature, fi) => (
                  <li key={fi} className="flex items-center gap-2.5">
                    <div className="w-1 h-1 rounded-full bg-[#D4AF6B] flex-shrink-0" />
                    <span className="text-[#F8F8F8]/70 text-sm font-body">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Price */}
              <div className={`pt-6 border-t ${service.highlight ? 'border-[#D4AF6B]/20' : 'border-[#F8F8F8]/08'}`}>
                <div className="flex items-end justify-between">
                  <div>
                    <span className="font-heading font-bold text-2xl" style={{
                      background: 'linear-gradient(135deg, #D4AF6B 0%, #F0D090 50%, #B8933F 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}>
                      {service.price}
                    </span>
                    <span className="text-[#888] text-xs font-body ml-2">{service.unit}</span>
                  </div>
                  <a
                    href="#booking"
                    className={`text-xs font-heading font-semibold tracking-wider uppercase transition-colors duration-300 ${
                      service.highlight
                        ? 'text-[#D4AF6B] hover:text-[#F0D090]'
                        : 'text-[#888] hover:text-[#D4AF6B]'
                    }`}
                  >
                    Enquire →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p className="text-center text-[#888]/60 text-xs font-body mt-8 tracking-wide">
          All packages include a complimentary first session assessment · Prices vary by duration and frequency
        </p>
      </div>
    </section>
  )
}
