'use client'

import { Lightning, Rocket, Basket, TShirt, Scales, Motorcycle } from '@phosphor-icons/react'
import { useScrollReveal } from '@/lib/useScrollReveal'

const services = [
  { icon: Lightning,  title: 'Layanan Kilat',  desc: 'Butuh cepat? Layanan kilat kami siap dalam waktu singkat. Baju penting, acara mendesak, beres!', badge: 'Paling Cepat', hl: false },
  { icon: Rocket,     title: 'Ekspress',        desc: 'Lebih cepat dari reguler, harga tetap terjangkau. Pilihan paling pas buat kamu yang sibuk.', badge: 'Populer', hl: false },
  { icon: Basket,     title: 'Reguler',         desc: 'Harga paling hemat, hasil tetap maksimal. Buat kebutuhan laundry harian kamu dan keluarga.', badge: 'Paling Hemat', hl: false },
  { icon: TShirt,     title: 'Cuci Satuan',     desc: '40+ jenis pakaian diterima — dari batik, blazer, kebaya, hingga bed cover dan karpet.', badge: null, hl: false },
  { icon: Scales,     title: 'Cuci Kiloan',     desc: 'Mulai dari Rp 3.000/kg. Pilih cuci lipat, cuci setrika, atau setrika saja sesuai kebutuhan.', badge: null, hl: false },
  { icon: Motorcycle, title: 'Antar Jemput',    desc: 'Mager keluar? Tenang, kita jemput laundry kamu dan antar balik kalau udah selesai.', badge: 'Hubungi Kami', hl: true },
]

function Card({ s, delay }: { s: typeof services[0]; delay: number }) {
  const { ref, visible } = useScrollReveal()
  const Icon = s.icon
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`service-card hoverable reveal ${visible ? 'visible' : ''} rounded-3xl p-7 sm:p-8 flex flex-col
        ${s.hl ? 'bg-brand-500' : 'bg-white border border-brand-100'}`}
    >
      <Icon size={34} weight="duotone" className={`mb-4 sc-icon-svg ${s.hl ? 'text-white' : 'text-brand-500'}`} />
      <h3 className={`sc-title font-jakarta font-extrabold text-lg mb-2 ${s.hl ? 'text-white' : 'text-gray-900'}`}>
        {s.title}
      </h3>
      <p className={`sc-desc font-inter text-sm leading-relaxed flex-1 ${s.hl ? 'text-white/80' : 'text-gray-500'}`}>
        {s.desc}
      </p>
      {s.badge && (
        <div className={`sc-badge mt-4 self-start text-xs font-jakarta font-bold px-3 py-1.5 rounded-full transition-all
          ${s.hl ? 'bg-white/20 text-white' : 'bg-brand-100 text-brand-600'}`}>
          {s.badge}
        </div>
      )}
    </div>
  )
}

export default function Services() {
  const { ref, visible } = useScrollReveal()
  return (
    <section className="py-20 sm:py-24 bg-brand-50" id="layanan">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div ref={ref} className={`reveal ${visible ? 'visible' : ''} text-center mb-14`}>
          <span className="text-brand-500 font-jakarta font-bold text-xs sm:text-sm uppercase tracking-widest">Layanan Kami</span>
          <h2 className="font-jakarta font-extrabold text-3xl sm:text-4xl text-gray-900 mt-2 leading-tight">
            Semua Ada,<br /><span className="text-brand-500">Semua Bisa.</span>
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
          {services.map((s, i) => <Card key={i} s={s} delay={i * 60} />)}
        </div>
      </div>
    </section>
  )
}
