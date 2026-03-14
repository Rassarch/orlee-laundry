'use client'

import { MapPin, Phone, InstagramLogo, Clock, WhatsappLogo } from '@phosphor-icons/react'
import { outletData } from '@/lib/data'
import { useScrollReveal } from '@/lib/useScrollReveal'

type IconComponent = React.ElementType

function InfoRow({ Icon, label, value }: { Icon: IconComponent; label: string; value: string }) {
  return (
    <div className="flex gap-3 items-start">
      <div className="w-9 h-9 bg-brand-50 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
        <Icon size={15} className="text-brand-500" weight="duotone" />
      </div>
      <div className="min-w-0">
        <p className="font-inter text-[11px] text-gray-400 leading-none mb-0.5">{label}</p>
        <p className="font-jakarta font-semibold text-sm text-gray-800 leading-snug break-words">{value}</p>
      </div>
    </div>
  )
}

function OutletCard({ outlet, delay }: { outlet: typeof outletData[0]; delay: number }) {
  const { ref, visible } = useScrollReveal()
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`outlet-card reveal ${visible ? 'visible' : ''} bg-white rounded-3xl overflow-hidden border border-brand-100 flex flex-col`}
    >
      {/* Header */}
      <div className={`bg-gradient-to-br ${outlet.accent} p-7 sm:p-8 relative overflow-hidden flex-shrink-0`}>
        <div className="absolute -top-5 -right-5 w-28 h-28 rounded-full bg-white/10" />
        <div className="absolute -bottom-8 right-10 w-20 h-20 rounded-full bg-white/[0.07]" />
        <p className={`font-jakarta font-bold text-[10px] uppercase tracking-[0.3em] mb-1.5
          ${outlet.dark ? 'text-white/40' : 'text-white/65'}`}>{outlet.label}</p>
        <h3 className="font-jakarta font-extrabold text-2xl text-white leading-tight">{outlet.name}</h3>
        <p className={`font-inter text-sm mt-1 ${outlet.dark ? 'text-white/45' : 'text-white/72'}`}>{outlet.sub}</p>
      </div>

      {/* Body */}
      <div className="p-7 sm:p-8 flex flex-col gap-4 flex-1">
        <InfoRow Icon={MapPin}       label="Alamat"    value={outlet.address} />
        <InfoRow Icon={Phone}        label="WhatsApp"  value={outlet.phone} />
        <InfoRow Icon={InstagramLogo} label="Instagram" value={outlet.ig} />
        <InfoRow Icon={Clock}        label="Jam Buka"  value={outlet.hours} />

        <div className="grid grid-cols-2 gap-3 mt-auto pt-2">
          <a href={`https://wa.me/${outlet.wa}`} target="_blank" rel="noopener noreferrer"
            className="wa-btn text-white font-jakarta font-bold text-sm py-3 rounded-2xl flex items-center justify-center gap-1.5">
            <WhatsappLogo size={15} weight="fill" /> Order WA
          </a>
          <a href={outlet.mapsUrl} target="_blank" rel="noopener noreferrer"
            className="border-2 border-brand-500 text-brand-500 font-jakarta font-bold text-sm py-3 rounded-2xl flex items-center justify-center gap-1.5 hover:bg-brand-500 hover:text-white transition-all">
            <MapPin size={15} weight="duotone" /> Maps
          </a>
        </div>
      </div>
    </div>
  )
}

export default function Locations() {
  const { ref, visible } = useScrollReveal()
  return (
    <section className="py-20 sm:py-24 bg-brand-50" id="lokasi">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div ref={ref} className={`reveal ${visible ? 'visible' : ''} text-center mb-14`}>
          <span className="text-brand-500 font-jakarta font-bold text-xs sm:text-sm uppercase tracking-widest">Lokasi Kami</span>
          <h2 className="font-jakarta font-extrabold text-3xl sm:text-4xl text-gray-900 mt-2 leading-tight">
            2 Outlet,<br /><span className="text-brand-500">Siap Melayani.</span>
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          {outletData.map((o, i) => <OutletCard key={o.id} outlet={o} delay={i * 100} />)}
        </div>
      </div>
    </section>
  )
}
