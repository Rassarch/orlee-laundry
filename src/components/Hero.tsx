'use client'

import { motion } from 'motion/react'
import { WhatsappLogo, MapPin, ArrowRight } from '@phosphor-icons/react'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: [0.22,1,0.36,1] },
})

const stats = [
  { val: '2',   label: 'Outlet Aktif'  },
  { val: '40+', label: 'Jenis Pakaian' },
  { val: '5★',  label: 'Rating Google' },
]

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center overflow-hidden" style={{ background: '#FFFBF7' }}>
      {/* Blobs */}
      <div className="absolute pointer-events-none" style={{ width:520,height:520,borderRadius:'50%',background:'radial-gradient(circle,#F97316 0%,transparent 65%)',opacity:0.09,top:-140,right:-120 }} />
      <div className="absolute pointer-events-none" style={{ width:300,height:300,borderRadius:'50%',background:'radial-gradient(circle,#FB923C 0%,transparent 65%)',opacity:0.07,bottom:-70,left:-80 }} />

      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 pt-24 pb-16 grid md:grid-cols-2 gap-10 lg:gap-16 items-center">

        {/* ── Left ── */}
        <div className="order-2 md:order-1">
          <motion.div {...fadeUp(0.05)}>
            <span className="inline-flex items-center gap-2 bg-brand-100 text-brand-700 text-xs font-jakarta font-bold px-4 py-2 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
              2 Outlet di Lampung
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.12)}
            className="font-jakarta font-extrabold text-4xl xs:text-5xl md:text-5xl lg:text-6xl leading-[1.08] text-gray-900 mb-5"
          >
            Laundry yang<br />
            <span className="text-brand-500">Bener-Bener</span><br />
            Bersih.
          </motion.h1>

          <motion.p {...fadeUp(0.2)} className="font-inter text-gray-500 text-base sm:text-lg leading-relaxed mb-8 max-w-md">
            Mager nyuci? Biar kita yang urus. Bersih, wangi, rapih — siap balik ke lemari kamu.
          </motion.p>

          <motion.div {...fadeUp(0.28)} className="flex flex-wrap gap-3">
            <a href="https://wa.me/628811197772" target="_blank" rel="noopener noreferrer"
              className="wa-btn flex items-center gap-2 text-white font-jakarta font-bold px-6 py-3.5 rounded-2xl text-sm sm:text-base">
              <WhatsappLogo size={18} weight="fill" />
              Order via WhatsApp
            </a>
            <a href="#harga"
              className="flex items-center gap-2 border-2 border-brand-500 text-brand-500 font-jakarta font-bold px-6 py-3.5 rounded-2xl text-sm sm:text-base hover:bg-brand-500 hover:text-white transition-all">
              Lihat Harga <ArrowRight size={16} />
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div {...fadeUp(0.35)} className="flex items-center gap-6 sm:gap-8 mt-9 flex-wrap">
            {stats.map((s, i) => (
              <div key={i} className="flex items-center gap-6 sm:gap-8">
                {i > 0 && <div className="hidden xs:block w-px h-9 bg-gray-200" />}
                <div>
                  <div className="font-jakarta font-extrabold text-2xl sm:text-3xl text-gray-900 leading-none">{s.val}</div>
                  <div className="font-inter text-xs text-gray-400 mt-1">{s.label}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── Right — Visual ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22,1,0.36,1] }}
          className="order-1 md:order-2 relative flex justify-center items-center py-10 md:py-0"
        >
          {/* Main morph blob */}
          <div
            className="float-el relative z-10 flex items-center justify-center"
            style={{
              width: 'clamp(220px, 40vw, 300px)',
              height: 'clamp(220px, 40vw, 300px)',
              background: 'linear-gradient(135deg,#F97316,#EA580C)',
              borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%',
              boxShadow: '0 32px 80px rgba(249,115,22,0.25)',
            }}
          >
            <svg viewBox="0 0 200 200" fill="none" style={{ width:'62%', height:'62%' }}>
              <rect x="30" y="20" width="140" height="160" rx="16" fill="white" opacity="0.96"/>
              <rect x="44" y="34" width="112" height="28" rx="6" fill="#FFF7ED"/>
              <circle cx="100" cy="120" r="44" fill="none" stroke="#F97316" strokeWidth="6"/>
              <circle cx="100" cy="120" r="30" fill="#FFF7ED" stroke="#FB923C" strokeWidth="3"/>
              <path d="M85 110 Q100 95 115 110 Q100 125 85 110Z" fill="#F97316" opacity="0.55"/>
              <circle cx="60" cy="48" r="8" fill="#F97316"/>
              <circle cx="140" cy="48" r="5" fill="#FB923C"/>
              <circle cx="124" cy="48" r="5" fill="#FED7AA"/>
            </svg>
          </div>

          {/* Badge top-right */}
          <motion.div
            initial={{ opacity:0, x:16, y:-8 }} animate={{ opacity:1, x:0, y:0 }}
            transition={{ delay:0.5, duration:0.45, ease:[0.22,1,0.36,1] }}
            className="absolute top-2 sm:top-4 right-0 bg-white rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5 z-20"
            style={{ boxShadow:'0 8px 28px rgba(0,0,0,0.1)' }}
          >
            <span style={{ fontSize:20 }}>👕</span>
            <div>
              <p className="font-jakarta font-bold text-xs text-gray-900">Cuci Selesai!</p>
              <p className="font-inter text-[11px] text-gray-400 leading-tight">Siap diambil</p>
            </div>
          </motion.div>

          {/* Badge bottom-left */}
          <motion.div
            initial={{ opacity:0, x:-16, y:8 }} animate={{ opacity:1, x:0, y:0 }}
            transition={{ delay:0.65, duration:0.45, ease:[0.22,1,0.36,1] }}
            className="absolute bottom-6 sm:bottom-8 left-0 bg-brand-500 rounded-2xl px-3.5 py-2.5 z-20"
            style={{ boxShadow:'0 10px 28px rgba(249,115,22,0.3)' }}
          >
            <p className="font-jakarta font-bold text-[11px] text-white/80">Mulai dari</p>
            <p className="font-jakarta font-extrabold text-lg text-white leading-tight">
              Rp 3.000<span className="text-sm font-normal">/kg</span>
            </p>
          </motion.div>

          {/* Location chip */}
          <motion.div
            initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }}
            transition={{ delay:0.8, duration:0.4 }}
            className="absolute -bottom-1 right-3 sm:right-6 bg-gray-900 rounded-xl px-3 py-1.5 flex items-center gap-1.5 z-20"
          >
            <MapPin size={11} weight="fill" className="text-brand-400 flex-shrink-0" />
            <span className="font-inter text-[11px] text-white whitespace-nowrap">Metro & Gading Rejo</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
