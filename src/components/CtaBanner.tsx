'use client'

import { useScrollReveal } from '@/lib/useScrollReveal'
import { WhatsappLogo } from '@phosphor-icons/react'

export default function CtaBanner() {
  const { ref, visible } = useScrollReveal()
  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6" style={{ background:'linear-gradient(135deg,#F97316,#EA580C)' }}>
      <div ref={ref} className={`reveal ${visible ? 'visible' : ''} max-w-4xl mx-auto text-center`}>
        <h2 className="font-jakarta font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white mb-4 leading-tight">
          Weekend cucian<br />numpuk?
        </h2>
        <p className="font-inter text-white/78 text-base sm:text-lg mb-10 max-w-lg mx-auto">
          Tenang, Orlee siap jemput dan antar. WhatsApp sekarang!
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a href="https://wa.me/628811197772" target="_blank" rel="noopener noreferrer"
            className="bg-white text-brand-500 font-jakarta font-extrabold px-7 py-4 rounded-2xl text-sm sm:text-base flex items-center justify-center gap-2.5 hover:shadow-2xl hover:-translate-y-1 transition-all">
            <WhatsappLogo size={19} weight="fill" className="text-green-500" />
            Metro — 0881-1197-772
          </a>
          <a href="https://wa.me/6282322729600" target="_blank" rel="noopener noreferrer"
            className="bg-white/12 border-2 border-white text-white font-jakarta font-extrabold px-7 py-4 rounded-2xl text-sm sm:text-base flex items-center justify-center gap-2.5 hover:bg-white hover:text-brand-500 hover:-translate-y-1 transition-all">
            <WhatsappLogo size={19} weight="fill" />
            Gading Rejo — 0823-2272-9600
          </a>
        </div>
      </div>
    </section>
  )
}
