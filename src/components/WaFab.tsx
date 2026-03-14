'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { WhatsappLogo, X } from '@phosphor-icons/react'

export default function WaFab() {
  const [open, setOpen]       = useState(false)
  const [show, setShow]       = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 300)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 0.7, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 20 }}
          transition={{ duration: 0.3, ease: [0.22,1,0.36,1] }}
          className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-2"
        >
          {/* Outlet cards */}
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.22, ease: [0.22,1,0.36,1] }}
                className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden w-56"
              >
                <p className="font-jakarta font-bold text-xs text-gray-400 px-4 pt-4 pb-2 uppercase tracking-widest">
                  Hubungi Kami
                </p>
                <a href="https://wa.me/628811197772" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 px-4 py-3 hover:bg-green-50 transition-colors border-t border-gray-100">
                  <div className="w-8 h-8 rounded-xl bg-green-100 flex items-center justify-center flex-shrink-0">
                    <WhatsappLogo size={16} weight="fill" className="text-green-600" />
                  </div>
                  <div>
                    <p className="font-jakarta font-bold text-xs text-gray-900">Metro</p>
                    <p className="font-inter text-[11px] text-gray-500">0881-1197-772</p>
                  </div>
                </a>
                <a href="https://wa.me/6282322729600" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 px-4 py-3 hover:bg-green-50 transition-colors border-t border-gray-100">
                  <div className="w-8 h-8 rounded-xl bg-green-100 flex items-center justify-center flex-shrink-0">
                    <WhatsappLogo size={16} weight="fill" className="text-green-600" />
                  </div>
                  <div>
                    <p className="font-jakarta font-bold text-xs text-gray-900">Gading Rejo</p>
                    <p className="font-inter text-[11px] text-gray-500">0823-2272-9600</p>
                  </div>
                </a>
              </motion.div>
            )}
          </AnimatePresence>

          {/* FAB button */}
          <button
            onClick={() => setOpen(!open)}
            aria-label="Order via WhatsApp"
            className="wa-fab"
            style={{ width: 52, height: 52 }}
          >
            <AnimatePresence mode="wait">
              {open
                ? <motion.span key="x"  initial={{rotate:-90,opacity:0}} animate={{rotate:0,opacity:1}} exit={{rotate:90,opacity:0}} transition={{duration:0.18}}><X size={22} /></motion.span>
                : <motion.span key="wa" initial={{rotate:90,opacity:0}}  animate={{rotate:0,opacity:1}} exit={{rotate:-90,opacity:0}} transition={{duration:0.18}}><WhatsappLogo size={24} weight="fill" /></motion.span>
              }
            </AnimatePresence>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
