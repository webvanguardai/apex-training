export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-[#0A0A0A] border-t border-white/5 px-6 md:px-12 lg:px-16 py-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <div className="font-display text-3xl text-[#F5F5F5] tracking-widest mb-1">APEX</div>
          <div className="text-[#F5F5F5]/25 text-xs tracking-widest uppercase">
            Dubai Marina · JBR Beach · DIFC · Online Worldwide
          </div>
        </div>

        <div className="flex flex-col md:items-end gap-2">
          <div className="text-[#F5F5F5]/40 text-xs tracking-widest uppercase">
            © {year} APEX Training. All rights reserved.
          </div>
          <div className="text-[#F5F5F5]/20 text-xs">
            Built by{' '}
            <span className="text-[#D4AF6B]/60">Web Vanguard</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
