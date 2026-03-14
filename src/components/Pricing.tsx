'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { useScrollReveal } from '@/lib/useScrollReveal'
import { kiloanMetro, kiloanGading, satuanData } from '@/lib/data'
import type { KiloanRow, SatuanRow } from '@/lib/data'
import {
  Warning, Lightning, Timer, Rocket,
  MagnifyingGlass, X, CaretDown, CaretUp,
} from '@phosphor-icons/react'

type PriceTab  = 'kiloan' | 'satuan'
type OutletTab = 'metro'  | 'gadingrejo'
type SpeedTier = 'r' | 'e' | 'k'

/* ─── speed tier config ─── */
const tiers: { id: SpeedTier; label: string; icon: React.ElementType; color: string; glow: string }[] = [
  { id: 'r', label: 'Reguler',  icon: Timer,     color: 'from-blue-500 to-blue-600',   glow: 'rgba(59,130,246,0.25)'  },
  { id: 'e', label: 'Ekspress', icon: Rocket,    color: 'from-amber-500 to-orange-500',glow: 'rgba(245,158,11,0.25)'  },
  { id: 'k', label: 'Kilat',    icon: Lightning, color: 'from-brand-500 to-brand-600', glow: 'rgba(249,115,22,0.3)'   },
]

/* ─── Kiloan card (3 big cards) ─── */
function KiloanCards({ rows }: { rows: KiloanRow[] }) {
  const [activeTier, setActiveTier] = useState<SpeedTier>('r')
  const tier = tiers.find(t => t.id === activeTier)!

  return (
    <div className="space-y-6">
      {/* Tier selector */}
      <div className="flex gap-2 flex-wrap">
        {tiers.map((t) => {
          const Icon = t.icon
          const active = activeTier === t.id
          return (
            <motion.button
              key={t.id}
              onClick={() => setActiveTier(t.id)}
              whileTap={{ scale: 0.96 }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-jakarta font-bold text-sm transition-all border-2
                ${active
                  ? 'border-transparent text-white shadow-lg'
                  : 'border-brand-100 bg-white text-gray-500 hover:border-brand-300 hover:text-gray-700'
                }`}
              style={active ? {
                background: `linear-gradient(135deg, ${t.color.includes('blue') ? '#3b82f6,#2563eb' : t.color.includes('amber') ? '#f59e0b,#f97316' : '#f97316,#ea580c'})`,
                boxShadow: `0 8px 24px ${t.glow}`,
              } : {}}
            >
              <Icon size={15} weight="duotone" />
              {t.label}
            </motion.button>
          )
        })}
      </div>

      {/* Cards */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTier}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="grid sm:grid-cols-3 gap-4"
        >
          {rows.map((row, i) => {
            const price = row[activeTier]
            const unavail = price === '–'
            return (
              <motion.div
                key={row.name}
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden rounded-3xl p-6 group cursor-default"
                style={{
                  background: 'rgba(255,255,255,0.72)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  border: '1.5px solid rgba(249,115,22,0.15)',
                  boxShadow: '0 4px 24px rgba(249,115,22,0.06), 0 1px 4px rgba(0,0,0,0.04)',
                }}
              >
                {/* Glow on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl pointer-events-none"
                  style={{ background: `radial-gradient(ellipse at 50% 0%, ${tier.glow} 0%, transparent 70%)` }}
                />

                {/* Tier badge */}
                <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[11px] font-jakarta font-bold text-white mb-4 bg-gradient-to-r ${tier.color}`}>
                  {(() => { const Icon = tier.icon; return <Icon size={11} weight="fill" /> })()}
                  {tier.label}
                </div>

                <h3 className="font-jakarta font-extrabold text-gray-900 text-lg leading-tight mb-3">
                  {row.name}
                </h3>

                {unavail ? (
                  <p className="font-inter text-gray-300 text-sm">Tidak tersedia</p>
                ) : (
                  <div>
                    <span className="font-inter text-gray-400 text-xs">per kg</span>
                    <p className="font-jakarta font-extrabold text-3xl text-gray-900 leading-none mt-0.5">
                      <span className="text-base font-semibold text-gray-400 mr-0.5">Rp</span>
                      {price}
                    </p>
                  </div>
                )}

                {/* Bottom accent line */}
                <div
                  className={`absolute bottom-0 left-0 right-0 h-1 rounded-b-3xl bg-gradient-to-r ${tier.color}
                    scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`}
                />
              </motion.div>
            )
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

/* ─── Satuan interactive table ─── */
function SatuanTable({ rows }: { rows: SatuanRow[] }) {
  const [search, setSearch]       = useState('')
  const [activeTier, setActiveTier] = useState<SpeedTier>('r')
  const [expanded, setExpanded]   = useState<number | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const filtered = rows.filter(r => r.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="space-y-5">
      {/* Search + tier selector row */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div
          className="flex items-center gap-2.5 flex-1 px-4 py-3 rounded-2xl border-2 border-brand-100 bg-white/80 focus-within:border-brand-400 transition-colors"
          style={{ backdropFilter: 'blur(8px)' }}
        >
          <MagnifyingGlass size={16} className="text-gray-400 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Cari jenis pakaian..."
            className="flex-1 bg-transparent font-inter text-sm text-gray-700 placeholder-gray-400 outline-none min-w-0"
          />
          {search && (
            <button onClick={() => setSearch('')} className="text-gray-400 hover:text-gray-600 flex-shrink-0">
              <X size={14} />
            </button>
          )}
        </div>

        {/* Tier pills */}
        <div className="flex gap-2 flex-shrink-0">
          {tiers.map(t => {
            const Icon = t.icon
            const active = activeTier === t.id
            return (
              <motion.button
                key={t.id}
                onClick={() => setActiveTier(t.id)}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl font-jakarta font-bold text-xs transition-all border-2
                  ${active ? 'border-transparent text-white' : 'border-brand-100 bg-white text-gray-500 hover:border-brand-300'}`}
                style={active ? {
                  background: `linear-gradient(135deg, ${t.color.includes('blue') ? '#3b82f6,#2563eb' : t.color.includes('amber') ? '#f59e0b,#f97316' : '#f97316,#ea580c'})`,
                  boxShadow: `0 4px 16px ${t.glow}`,
                } : {}}
              >
                <Icon size={13} weight="duotone" />
                <span className="hidden xs:inline">{t.label}</span>
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* Count */}
      <p className="font-inter text-xs text-gray-400">
        {filtered.length} item{filtered.length !== 1 ? 's' : ''}
        {search && ` · hasil pencarian "${search}"`}
      </p>

      {/* Glass list */}
      <div
        className="rounded-3xl overflow-hidden border border-orange-100/60"
        style={{
          background: 'rgba(255,255,255,0.6)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
        }}
      >
        {/* Header */}
        <div className="grid grid-cols-[1fr_auto] px-5 py-3 border-b border-orange-100/60"
          style={{ background: 'rgba(249,115,22,0.07)' }}>
          <span className="font-jakarta font-bold text-xs uppercase tracking-widest text-brand-600">Jenis Pakaian</span>
          <span className="font-jakarta font-bold text-xs uppercase tracking-widest text-brand-600 text-right">Harga</span>
        </div>

        <AnimatePresence>
          {filtered.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-jakarta font-bold text-gray-400 text-sm">Tidak ditemukan 😕</p>
              <button onClick={() => setSearch('')} className="text-brand-500 font-inter text-xs mt-2 hover:underline">
                Reset pencarian
              </button>
            </div>
          ) : (
            filtered.map((row, i) => {
              const price  = row[activeTier]
              const unavail = price === '–'
              const isOpen  = expanded === i
              const tier    = tiers.find(t => t.id === activeTier)!

              return (
                <motion.div
                  key={`${row.name}-${activeTier}`}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: Math.min(i * 0.018, 0.3) }}
                >
                  {/* Row */}
                  <button
                    onClick={() => setExpanded(isOpen ? null : i)}
                    className="w-full grid grid-cols-[1fr_auto_auto] items-center gap-3 px-5 py-3.5 text-left
                      hover:bg-brand-50/60 transition-colors border-b border-orange-100/40 last:border-0 group"
                  >
                    <span className="font-jakarta font-semibold text-sm text-gray-800 group-hover:text-brand-600 transition-colors">
                      {row.name}
                    </span>

                    {unavail ? (
                      <span className="font-inter text-xs text-gray-300 text-right">—</span>
                    ) : (
                      <span className="font-jakarta font-extrabold text-sm text-right" style={{
                        background: `linear-gradient(135deg, ${tier.color.includes('blue') ? '#3b82f6,#2563eb' : tier.color.includes('amber') ? '#f59e0b,#f97316' : '#f97316,#ea580c'})`,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }}>
                        Rp {price}
                      </span>
                    )}

                    <span className="text-gray-300 group-hover:text-brand-400 transition-colors">
                      {isOpen ? <CaretUp size={13} /> : <CaretDown size={13} />}
                    </span>
                  </button>

                  {/* Expanded — all tiers */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div
                          className="px-5 py-4 grid grid-cols-3 gap-3 border-b border-orange-100/40"
                          style={{ background: 'rgba(249,115,22,0.03)' }}
                        >
                          {tiers.map(t => {
                            const p  = row[t.id]
                            const na = p === '–'
                            const TIcon = t.icon
                            return (
                              <div
                                key={t.id}
                                className="rounded-2xl p-3 flex flex-col items-center gap-1.5 border"
                                style={{
                                  background: activeTier === t.id
                                    ? 'rgba(249,115,22,0.07)'
                                    : 'rgba(255,255,255,0.7)',
                                  borderColor: activeTier === t.id
                                    ? 'rgba(249,115,22,0.3)'
                                    : 'rgba(249,115,22,0.1)',
                                }}
                              >
                                <TIcon size={14} weight="duotone" className="text-gray-400" />
                                <span className="font-jakarta font-bold text-[10px] text-gray-500 uppercase tracking-wide">
                                  {t.label}
                                </span>
                                {na ? (
                                  <span className="font-inter text-xs text-gray-300">—</span>
                                ) : (
                                  <span className="font-jakarta font-extrabold text-sm text-gray-900">
                                    Rp {p}
                                  </span>
                                )}
                              </div>
                            )
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )
            })
          )}
        </AnimatePresence>
      </div>

      <p className="font-inter text-xs text-gray-400 text-center">
        Harga satuan berlaku sama di kedua outlet — Metro &amp; Gading Rejo
      </p>
    </div>
  )
}

/* ─── Main section ─── */
export default function Pricing() {
  const [tab, setTab]       = useState<PriceTab>('kiloan')
  const [outlet, setOutlet] = useState<OutletTab>('metro')
  const { ref, visible }    = useScrollReveal()

  return (
    <section className="relative py-20 sm:py-24 overflow-hidden" id="harga"
      style={{ background: 'linear-gradient(160deg, #fff 0%, #FFF7ED 40%, #fff 100%)' }}>

      {/* Ambient orbs */}
      <div className="absolute pointer-events-none" style={{
        width: 500, height: 500, borderRadius: '50%',
        background: 'radial-gradient(circle, #F97316 0%, transparent 65%)',
        opacity: 0.05, top: -100, right: -150,
      }} />
      <div className="absolute pointer-events-none" style={{
        width: 360, height: 360, borderRadius: '50%',
        background: 'radial-gradient(circle, #FB923C 0%, transparent 65%)',
        opacity: 0.04, bottom: 0, left: -80,
      }} />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div ref={ref} className={`reveal ${visible ? 'visible' : ''} text-center mb-10`}>
          <span className="text-brand-500 font-jakarta font-bold text-xs sm:text-sm uppercase tracking-widest">Price List</span>
          <h2 className="font-jakarta font-extrabold text-3xl sm:text-4xl text-gray-900 mt-2 leading-tight">
            Harga Jujur,<br /><span className="text-brand-500">Kualitas Nyata.</span>
          </h2>
        </div>

        {/* Main tab switcher */}
        <div className="flex justify-center mb-8">
          <div
            className="p-1.5 rounded-2xl inline-flex gap-1"
            style={{
              background: 'rgba(255,255,255,0.75)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              border: '1.5px solid rgba(249,115,22,0.15)',
              boxShadow: '0 4px 20px rgba(249,115,22,0.08)',
            }}
          >
            {(['kiloan', 'satuan'] as PriceTab[]).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`relative font-jakarta font-bold text-sm px-6 sm:px-8 py-2.5 rounded-xl transition-all`}
              >
                {tab === t && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute inset-0 rounded-xl bg-brand-500"
                    style={{ boxShadow: '0 4px 14px rgba(249,115,22,0.35)' }}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className={`relative z-10 transition-colors ${tab === t ? 'text-white' : 'text-gray-500 hover:text-gray-700'}`}>
                  {t === 'kiloan' ? '⚖️ Kiloan' : '👔 Satuan'}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {tab === 'kiloan' ? (
              <div className="space-y-6">
                {/* Outlet selector */}
                <div className="flex gap-2.5 flex-wrap">
                  {([
                    { id: 'metro',      label: 'Metro',       sub: 'Kota Metro'    },
                    { id: 'gadingrejo', label: 'Gading Rejo', sub: 'Kab. Pringsewu' },
                  ] as { id: OutletTab; label: string; sub: string }[]).map((o) => (
                    <button
                      key={o.id}
                      onClick={() => setOutlet(o.id)}
                      className={`flex items-center gap-2.5 px-4 py-2.5 rounded-2xl transition-all border-2 font-jakarta font-bold text-sm
                        ${outlet === o.id
                          ? 'bg-gray-900 border-gray-900 text-white shadow-lg'
                          : 'bg-white border-gray-200 text-gray-600 hover:border-gray-400'}`}
                    >
                      <span className={`w-2 h-2 rounded-full flex-shrink-0 ${outlet === o.id ? 'bg-brand-400' : 'bg-gray-300'}`} />
                      <span>{o.label}</span>
                      <span className={`text-xs font-inter font-normal ${outlet === o.id ? 'text-white/60' : 'text-gray-400'}`}>
                        {o.sub}
                      </span>
                    </button>
                  ))}
                </div>

                <KiloanCards rows={outlet === 'metro' ? kiloanMetro : kiloanGading} />

                {/* Ketentuan glass card */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="rounded-3xl p-5 sm:p-6"
                  style={{
                    background: 'rgba(255,255,255,0.65)',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    border: '1.5px solid rgba(249,115,22,0.2)',
                    boxShadow: '0 4px 24px rgba(249,115,22,0.06)',
                  }}
                >
                  <div className="flex items-center gap-2 font-jakarta font-bold text-gray-900 mb-3 text-sm sm:text-base">
                    <Warning size={17} className="text-brand-500 flex-shrink-0" weight="duotone" />
                    Ketentuan
                  </div>
                  <ul className="space-y-2 font-inter text-sm text-gray-600">
                    {[
                      ['di bawah 1 kg', 'dihitung dengan harga satuan'],
                      ['1–3 kg',        'dibulatkan menjadi 3 kg'],
                      ['≥ 3 kg',        'dihitung sesuai timbangan'],
                    ].map(([bold, rest], i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-400 flex-shrink-0 mt-1.5" />
                        <span>Cucian <strong className="text-gray-800">{bold}</strong> {rest}.</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            ) : (
              <SatuanTable rows={satuanData} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
