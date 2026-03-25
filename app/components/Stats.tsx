'use client'

export default function Stats() {
  const stats = [
    { number: '500+', label: 'Clients Transformed', suffix: '' },
    { number: '98%', label: 'Success Rate', suffix: '' },
    { number: '10', label: 'Years Experience', suffix: '+' },
    { number: '3', label: 'Training Locations', suffix: '' },
  ]

  return (
    <section className="relative py-16 bg-[#0D0D0D] border-y border-[#D4AF6B]/10">
      <div className="absolute inset-0 bg-gradient-to-r from-[#D4AF6B]/02 via-transparent to-[#D4AF6B]/02" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`flex flex-col items-center text-center py-4 ${
                index < stats.length - 1 ? 'lg:border-r lg:border-[#D4AF6B]/10' : ''
              }`}
            >
              <div className="flex items-end gap-1 mb-2">
                <span
                  className="font-heading font-bold text-5xl md:text-6xl tracking-tight"
                  style={{
                    background: 'linear-gradient(135deg, #D4AF6B 0%, #F0D090 50%, #B8933F 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {stat.number}
                </span>
                {stat.suffix && (
                  <span
                    className="font-heading font-bold text-3xl mb-1"
                    style={{
                      background: 'linear-gradient(135deg, #D4AF6B 0%, #F0D090 50%, #B8933F 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    {stat.suffix}
                  </span>
                )}
              </div>
              <span className="text-[#888] text-sm font-body tracking-wider uppercase">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
