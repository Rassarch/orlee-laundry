'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { List, X, WhatsappLogo } from '@phosphor-icons/react'

const links = [
  { href: '#layanan',   label: 'Layanan' },
  { href: '#harga',     label: 'Harga' },
  { href: '#lokasi',    label: 'Lokasi' },
  { href: '#testimoni', label: 'Testimoni' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLink = () => setOpen(false)

  return (
    <motion.header
      initial={{ y: -72, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.05, ease: [0.22,1,0.36,1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/96 backdrop-blur-md shadow-sm border-b border-orange-100' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 flex-shrink-0">
          <div className="w-9 h-9 rounded-xl bg-brand-500 flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="14" stroke="white" strokeWidth="3" fill="none"/>
              <path d="M12 18 Q20 13 28 18 Q20 23 12 18Z" fill="white"/>
              <circle cx="11" cy="11" r="3.5" fill="white"/>
            </svg>
          </div>
          <span className="font-jakarta font-extrabold text-[17px] text-gray-900 leading-none">
            Orlee <span className="text-brand-500">Laundry</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a key={l.href} href={l.href}
              className="nav-link font-jakarta font-medium text-sm text-gray-600 hover:text-brand-500 transition-colors">
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA + hamburger */}
        <div className="flex items-center gap-2">
          <a href="https://wa.me/628811197772" target="_blank" rel="noopener noreferrer"
            className="hidden sm:flex wa-btn items-center gap-2 text-white font-jakarta font-semibold text-sm px-5 py-2.5 rounded-full">
            <WhatsappLogo size={15} weight="fill" />
            Order Sekarang
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl text-gray-700 hover:bg-brand-50 transition-colors"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
          >
            {open ? <X size={22} /> : <List size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden bg-white border-t border-orange-100"
          >
            <div className="px-5 py-4 flex flex-col gap-1">
              {links.map((l) => (
                <a key={l.href} href={l.href} onClick={handleLink}
                  className="font-jakarta font-medium text-sm text-gray-700 hover:text-brand-500 py-2.5 border-b border-gray-100 last:border-0 transition-colors">
                  {l.label}
                </a>
              ))}
              <div className="pt-3 flex flex-col gap-2">
                <a href="https://wa.me/628811197772" target="_blank" rel="noopener noreferrer"
                  className="wa-btn text-white font-jakarta font-semibold text-sm px-5 py-3 rounded-2xl text-center flex items-center justify-center gap-2">
                  <WhatsappLogo size={16} weight="fill" />
                  Metro — 0881-1197-772
                </a>
                <a href="https://wa.me/6282322729600" target="_blank" rel="noopener noreferrer"
                  className="border-2 border-brand-500 text-brand-500 font-jakarta font-semibold text-sm px-5 py-3 rounded-2xl text-center">
                  Gading Rejo — 0823-2272-9600
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
