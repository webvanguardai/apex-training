'use client'

const results = [
  '–18kg · 12 weeks',
  'Marathon PB',
  '42% strength increase',
  'Body recomp in 16 weeks',
  'First pull-up at 44',
  'Back pain eliminated',
  'Ran first 5K',
  'AED 0 wasted on supplements that don\'t work',
]

const separator = '·'

export default function Ticker() {
  const items = [...results, ...results] // duplicate for seamless loop

  return (
    <div className="relative overflow-hidden bg-[#D4AF6B] py-4 border-y border-[#D4AF6B]">
      <div className="ticker-track">
        {items.map((item, i) => (
          <span key={i} className="inline-flex items-center">
            <span className="font-body font-semibold text-[#0A0A0A] text-sm tracking-wide uppercase px-8">
              {item}
            </span>
            <span className="text-[#0A0A0A]/50 text-lg">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
