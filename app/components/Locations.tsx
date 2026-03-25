'use client'

export default function Locations() {
  const locations = [
    {
      name: 'Dubai Marina',
      description: 'State-of-the-art private gym facility on Marina Walk. Preferred base for Marina & JBR clients.',
      tags: ['Private Studio', 'Waterfront', 'Premium Equipment'],
      primary: true,
    },
    {
      name: 'JBR Beach',
      description: 'Outdoor functional training on the iconic JBR beachfront. Beach-specific conditioning and bodyweight mastery.',
      tags: ['Outdoor', 'Beach Training', 'Sunrise Sessions'],
      primary: false,
    },
    {
      name: 'Downtown Dubai',
      description: 'Centrally located premium gym partnerships. Ideal for Business Bay and DIFC professionals.',
      tags: ['Partner Gym', 'Business Bay', 'Evening Sessions'],
      primary: false,
    },
    {
      name: 'Online · Worldwide',
      description: 'Full remote coaching for clients outside Dubai or those who prefer training at home or their own gym.',
      tags: ['Remote', 'Any Timezone', 'WhatsApp Support'],
      primary: false,
    },
  ]

  return (
    <section id="locations" className="relative py-28 bg-[#0D0D0D] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-8 h-px bg-[#D4AF6B]" />
            <span className="text-[#D4AF6B] text-xs font-heading tracking-[0.3em] uppercase">Where We Train</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-[#F8F8F8] leading-tight">
              Training Locations
            </h2>
            <p className="text-[#888] text-sm font-body max-w-xs">
              From beachfront to boardroom. Elite training wherever you are.
            </p>
          </div>
        </div>

        {/* Locations grid */}
        <div className="grid md:grid-cols-2 gap-4 mb-16">
          {locations.map((loc, i) => (
            <div
              key={i}
              className={`location-pill relative p-8 flex flex-col gap-4 cursor-default`}
            >
              {/* Number */}
              <div className="flex items-center justify-between">
                <span className="text-[#D4AF6B]/30 font-heading font-bold text-4xl tracking-tight">
                  0{i + 1}
                </span>
                {loc.primary && (
                  <span className="text-[10px] font-heading font-bold tracking-[0.2em] uppercase text-[#D4AF6B] border border-[#D4AF6B]/30 px-2 py-0.5">
                    Main Base
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-heading font-bold text-xl text-[#F8F8F8] mb-2 flex items-center gap-3">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-4 h-4 text-[#D4AF6B] flex-shrink-0">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                  {loc.name}
                </h3>
                <p className="text-[#888] text-sm font-body leading-relaxed">
                  {loc.description}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-auto">
                {loc.tags.map((tag, ti) => (
                  <span
                    key={ti}
                    className="text-[10px] font-heading tracking-wider uppercase text-[#F8F8F8]/40 bg-[#F8F8F8]/04 border border-[#F8F8F8]/08 px-2.5 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Google Maps embed */}
        <div className="relative">
          <div className="absolute -top-2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF6B]/30 to-transparent" />
          <div className="overflow-hidden border border-[#D4AF6B]/10">
            <div className="relative" style={{ paddingBottom: '40%', minHeight: '280px' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3613.5040441453!2d55.12764431536!3d25.076007983951!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f6b5493c97ba3%3A0x2fcaaf5f5bc45536!2sDubai%20Marina!5e0!3m2!1sen!2sae!4v1711000000000!5m2!1sen!2sae"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  border: 0,
                  filter: 'grayscale(100%) invert(92%) contrast(83%)',
                }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="APEX Training Dubai Marina Location"
              />
            </div>
          </div>
          <div className="absolute bottom-4 left-4 bg-[#0A0A0A]/90 backdrop-blur-sm border border-[#D4AF6B]/20 px-4 py-2.5">
            <p className="text-[#F8F8F8] text-sm font-heading font-semibold">Dubai Marina</p>
            <p className="text-[#D4AF6B] text-xs font-body mt-0.5">Primary Training Location</p>
          </div>
        </div>
      </div>
    </section>
  )
}
