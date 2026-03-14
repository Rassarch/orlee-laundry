'use client'

import { testimonials } from '@/lib/data'
import { useScrollReveal } from '@/lib/useScrollReveal'
import { Star } from '@phosphor-icons/react'

function Card({ t, delay }: { t: typeof testimonials[0]; delay: number }) {
  const { ref, visible } = useScrollReveal()
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal ${visible ? 'visible' : ''} rounded-3xl p-7 sm:p-8 flex flex-col
        ${t.highlight ? 'bg-brand-500' : 'bg-brand-50'}`}
    >
      <div className="flex gap-0.5 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={15} weight="fill" className={t.highlight ? 'text-white' : 'text-brand-500'} />
        ))}
      </div>
      <p className={`font-inter text-sm leading-relaxed flex-1 mb-6 ${t.highlight ? 'text-white/90' : 'text-gray-600'}`}>
        "{t.text}"
      </p>
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center font-jakarta font-bold text-sm flex-shrink-0"
          style={{
            background: t.highlight ? 'rgba(255,255,255,0.22)' : '#FFEDD5',
            color:      t.highlight ? 'white' : '#EA580C',
          }}
        >
          {t.initials}
        </div>
        <div>
          <p className={`font-jakarta font-bold text-sm leading-tight ${t.highlight ? 'text-white' : 'text-gray-900'}`}>{t.name}</p>
          <p className={`font-inter text-xs ${t.highlight ? 'text-white/55' : 'text-gray-400'}`}>{t.source}</p>
        </div>
      </div>
    </div>
  )
}

export default function Testimonials() {
  const { ref, visible } = useScrollReveal()
  return (
    <section className="py-20 sm:py-24 bg-white" id="testimoni">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div ref={ref} className={`reveal ${visible ? 'visible' : ''} text-center mb-14`}>
          <span className="text-brand-500 font-jakarta font-bold text-xs sm:text-sm uppercase tracking-widest">Testimoni</span>
          <h2 className="font-jakarta font-extrabold text-3xl sm:text-4xl text-gray-900 mt-2 leading-tight">
            Pelanggan Ngomong<br /><span className="text-brand-500">Sendiri.</span>
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => <Card key={i} t={t} delay={i * 80} />)}
        </div>
      </div>
    </section>
  )
}
