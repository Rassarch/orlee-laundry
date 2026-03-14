'use client'

import { outletData } from '@/lib/data'
import { InstagramLogo, WhatsappLogo, MapPin } from '@phosphor-icons/react'

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white py-14 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10 mb-10">

          {/* Brand */}
          <div className="sm:col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-brand-500 flex items-center justify-center flex-shrink-0">
                <svg width="20" height="20" viewBox="0 0 40 40" fill="none">
                  <circle cx="20" cy="20" r="14" stroke="white" strokeWidth="3" fill="none"/>
                  <path d="M12 18 Q20 13 28 18 Q20 23 12 18Z" fill="white"/>
                  <circle cx="11" cy="11" r="3.5" fill="white"/>
                </svg>
              </div>
              <span className="font-jakarta font-extrabold text-[17px] leading-none">
                Orlee <span className="text-brand-400">Laundry</span>
              </span>
            </div>
            <p className="font-inter text-sm text-gray-400 leading-relaxed max-w-xs">
              Laundry terpercaya di Lampung. Bersih, wangi, rapih — siap melayani kamu setiap hari.
            </p>
            <div className="flex gap-2.5 mt-5">
              {outletData.map((o) => (
                <a key={o.id} href={o.igUrl} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 bg-gray-800 hover:bg-brand-500 text-gray-400 hover:text-white transition-all px-3 py-2 rounded-xl text-xs font-inter">
                  <InstagramLogo size={13} />
                  {o.name}
                </a>
              ))}
            </div>
          </div>

          {/* Outlets */}
          <div>
            <h4 className="font-jakarta font-bold text-[10px] uppercase tracking-[0.28em] text-gray-500 mb-5">Outlet</h4>
            <div className="space-y-5">
              {outletData.map((o) => (
                <div key={o.id} className="flex gap-2.5">
                  <MapPin size={14} className="text-brand-400 flex-shrink-0 mt-0.5" weight="duotone" />
                  <div className="min-w-0">
                    <p className="font-jakarta font-semibold text-sm text-white leading-tight">{o.name}</p>
                    <p className="font-inter text-xs text-gray-500 mt-0.5 leading-snug">{o.address}</p>
                    <a href={`https://wa.me/${o.wa}`} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-inter text-green-400 hover:text-green-300 transition-colors mt-1">
                      <WhatsappLogo size={11} weight="fill" />
                      {o.phone}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-jakarta font-bold text-[10px] uppercase tracking-[0.28em] text-gray-500 mb-5">Jam Buka</h4>
            <div className="space-y-2 font-inter text-sm text-gray-300">
              <p>Senin – Sabtu</p>
              <p className="font-jakarta font-extrabold text-white text-xl leading-none">08.00 – 18.00</p>
              <p className="text-xs text-gray-500">WIB</p>
            </div>
            <div className="mt-5 inline-flex items-center gap-2 bg-red-950/60 border border-red-900/40 text-red-400 text-xs font-inter px-3 py-2 rounded-xl">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0" />
              Minggu: Tutup
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-inter text-gray-600 text-xs order-2 sm:order-1">
            © {new Date().getFullYear()} Orlee Laundry. All rights reserved.
          </p>
          <p className="font-inter text-gray-600 text-xs order-1 sm:order-2">
            Part of <span className="text-gray-400">Orlee Semesta</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
