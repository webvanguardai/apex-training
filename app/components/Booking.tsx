'use client'

import { useState, FormEvent } from 'react'

export default function Booking() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('loading')
    const formData = new FormData(e.currentTarget)

    try {
      const res = await fetch('https://formspree.io/f/xpzgkqvd', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      })
      if (res.ok) {
        setStatus('success')
        ;(e.target as HTMLFormElement).reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const inputClass = 'form-input w-full px-4 py-3.5 text-sm font-body rounded-none'
  const selectClass = 'form-input w-full px-4 py-3.5 text-sm font-body rounded-none bg-[#0A0A0A] appearance-none cursor-pointer'

  return (
    <section id="booking" className="relative py-28 bg-[#0A0A0A] overflow-hidden noise-overlay">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF6B]/03 via-transparent to-transparent" />
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `linear-gradient(rgba(212,175,107,1) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,107,1) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Big headline */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-px bg-[#D4AF6B]" />
            <span className="text-[#D4AF6B] text-xs font-heading tracking-[0.3em] uppercase">Take Action Now</span>
            <div className="w-12 h-px bg-[#D4AF6B]" />
          </div>
          <h2 className="font-heading font-bold text-5xl md:text-7xl leading-[0.9] tracking-tight mb-6">
            <span className="text-[#F8F8F8]">Your first session</span>
            <br />
            <span style={{
              background: 'linear-gradient(135deg, #D4AF6B 0%, #F0D090 50%, #B8933F 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              is free.
            </span>
          </h2>
          <p className="text-[#888] text-lg font-body max-w-md mx-auto">
            No commitment. No credit card. Just you, Alex, and a plan that works.
          </p>
        </div>

        {/* Form container */}
        <div className="max-w-2xl mx-auto">
          <div className="border border-[#D4AF6B]/15 p-8 md:p-12 bg-[#0D0D0D]">
            {status === 'success' ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 border border-[#D4AF6B] flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-[#D4AF6B]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h3 className="font-heading font-bold text-2xl text-[#F8F8F8] mb-3">Message Received</h3>
                <p className="text-[#888] font-body">Alex will be in touch within 2 hours. Check your WhatsApp too.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[#888] text-xs font-heading tracking-[0.2em] uppercase mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Alex Carter"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-[#888] text-xs font-heading tracking-[0.2em] uppercase mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="your@email.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[#888] text-xs font-heading tracking-[0.2em] uppercase mb-2">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="+971 50 000 0000"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-[#888] text-xs font-heading tracking-[0.2em] uppercase mb-2">
                    Your Primary Goal *
                  </label>
                  <div className="relative">
                    <select name="goal" required className={selectClass}>
                      <option value="">Select your goal</option>
                      <option value="Weight Loss">Weight Loss & Fat Burning</option>
                      <option value="Muscle Building">Muscle Building & Body Composition</option>
                      <option value="Athletic Performance">Athletic Performance</option>
                      <option value="Post-Injury Recovery">Post-Injury Recovery</option>
                      <option value="Marathon & Endurance">Marathon & Endurance Training</option>
                      <option value="General Fitness">General Fitness & Lifestyle</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg className="w-4 h-4 text-[#D4AF6B]/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[#888] text-xs font-heading tracking-[0.2em] uppercase mb-2">
                    Preferred Location
                  </label>
                  <div className="relative">
                    <select name="location" className={selectClass}>
                      <option value="">Select location</option>
                      <option value="Dubai Marina">Dubai Marina (Studio)</option>
                      <option value="JBR Beach">JBR Beach (Outdoor)</option>
                      <option value="Downtown Dubai">Downtown Dubai / Business Bay</option>
                      <option value="Online">Online Coaching</option>
                      <option value="Flexible">Flexible — Let Alex Recommend</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg className="w-4 h-4 text-[#D4AF6B]/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                <input type="hidden" name="_subject" value="APEX Training — Free Session Booking" />

                {status === 'error' && (
                  <p className="text-red-400 text-sm font-body text-center">
                    Something went wrong. Try again or WhatsApp Alex directly.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn-gold w-full py-4 bg-[#D4AF6B] text-[#0A0A0A] font-heading font-bold text-sm tracking-[0.2em] uppercase hover:bg-[#E8CC8A] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                >
                  {status === 'loading' ? (
                    <>
                      <div className="w-4 h-4 border-2 border-[#0A0A0A]/30 border-t-[#0A0A0A] rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Book My Free Session
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </>
                  )}
                </button>

                <p className="text-center text-[#888]/50 text-xs font-body">
                  Or reach Alex directly on{' '}
                  <a
                    href="https://wa.me/971500000000"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#25D366] hover:underline"
                  >
                    WhatsApp +971 50 000 0000
                  </a>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
