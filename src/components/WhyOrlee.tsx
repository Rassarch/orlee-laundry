'use client'

import { useScrollReveal } from '@/lib/useScrollReveal'
import { SealCheck, Sparkle, FolderStar } from '@phosphor-icons/react'

const cards = [
  { icon: SealCheck,  title: 'Bersih Terjamin',    desc: 'Proses cuci higienis dengan deterjen premium. Pakaianmu bersih sampai ke serat kain.', hl: false },
  { icon: Sparkle,    title: 'Wangi Seharian',      desc: 'Formula pelicin & pewangi pilihan bikin pakaian harum tahan lama, nyaman dipakai seharian.', hl: true },
  { icon: FolderStar, title: 'Rapih & Tersetrika',  desc: 'Setiap pakaian dilipat dan disetrika dengan rapi. Tinggal pakai, langsung tampil percaya diri.', hl: false },
]

function Card({ card, delay }: { card: typeof cards[0]; delay: number }) {
  const { ref, visible } = useScrollReveal()
  const Icon = card.icon
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`why-card reveal ${visible ? 'visible' : ''} rounded-3xl p-7 sm:p-8 cursor-default
        ${card.hl ? 'bg-brand-500' : 'bg-brand-50'}`}
    >
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all
        ${card.hl ? 'bg-white/20' : 'bg-brand-100'}`}>
        <Icon size={28} weight="duotone" className={card.hl ? 'text-white' : 'text-brand-500'} />
      </div>
      <h3 className={`font-jakarta font-extrabold text-xl mb-3 ${card.hl ? 'text-white' : 'text-gray-900'}`}>
        {card.title}
      </h3>
      <p className={`font-inter text-sm leading-relaxed ${card.hl ? 'text-white/82' : 'text-gray-500'}`}>
        {card.desc}
      </p>
    </div>
  )
}

export default function WhyOrlee() {
  const { ref, visible } = useScrollReveal()
  return (
    <section className="py-20 sm:py-24 bg-white" id="kenapa">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div ref={ref} className={`reveal ${visible ? 'visible' : ''} text-center mb-14`}>
          <span className="text-brand-500 font-jakarta font-bold text-xs sm:text-sm uppercase tracking-widest">Kenapa Orlee?</span>
          <h2 className="font-jakarta font-extrabold text-3xl sm:text-4xl text-gray-900 mt-2 leading-tight">
            Tak Kenal Maka<br /><span className="text-brand-500">Tak Sayang.</span>
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
          {cards.map((c, i) => <Card key={i} card={c} delay={i * 80} />)}
        </div>
      </div>
    </section>
  )
}
