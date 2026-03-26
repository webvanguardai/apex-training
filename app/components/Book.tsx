'use client'

import { useState } from 'react'

export default function Book() {
  const [value, setValue] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!value.trim()) return
    setStatus('sending')
    try {
      const res = await fetch('https://formspree.io/f/xpzgkqvd', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ whatsapp: value }),
      })
      if (res.ok) {
        setStatus('done')
        setValue('')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section
      id="book"
      className="bg-[#0D0D0D] min-h-[70vh] flex flex-col justify-center px-6 md:px-12 lg:px-16 py-24 md:py-36 border-t border-white/5"
    >
      <div className="max-w-2xl">
        {/* Label */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-px bg-[#D4AF6B]" />
          <span className="text-[#D4AF6B] text-xs tracking-[0.3em] uppercase">The First Step</span>
        </div>

        {/* Headline */}
        <h2 className="font-display text-[clamp(50px,8vw,100px)] text-[#F5F5F5] leading-none mb-12">
          START<br />YOUR<br />CYCLE.
        </h2>

        {/* The brutally minimal form */}
        {status === 'done' ? (
          <div className="py-8">
            <p className="font-display text-4xl text-[#D4AF6B]">DONE.</p>
            <p className="text-[#F5F5F5]/40 text-sm mt-3 tracking-wide">Alex will reach out within 24 hours.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-8 max-w-md">
            <input
              type="tel"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Your WhatsApp number"
              required
              className="w-full text-lg py-4 text-[#F5F5F5] bg-transparent border-b border-[#555555] focus:border-[#D4AF6B] outline-none transition-colors duration-300 placeholder-[#555555]"
            />
            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn-apex bg-[#D4AF6B] self-start px-10 py-4 text-sm font-semibold tracking-widest uppercase disabled:opacity-50"
            >
              <span className="text-[#0A0A0A]">
                {status === 'sending' ? 'Sending...' : 'Get Started'}
              </span>
            </button>
            {status === 'error' && (
              <p className="text-red-400/70 text-xs tracking-wide">Something went wrong. Try again.</p>
            )}
          </form>
        )}

        {/* WhatsApp direct */}
        <p className="mt-12 text-[#F5F5F5]/20 text-xs tracking-widest uppercase">
          Or message directly:{' '}
          <a
            href="https://wa.me/971585324519"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#F5F5F5]/40 hover:text-[#D4AF6B] transition-colors duration-300"
          >
            +971 50 000 0000
          </a>
        </p>
      </div>
    </section>
  )
}
