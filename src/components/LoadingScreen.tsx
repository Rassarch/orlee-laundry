'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'

export default function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [count, setCount]   = useState(0)
  const [phase, setPhase]   = useState<'count' | 'wipe' | 'out'>('count')

  useEffect(() => {
    const duration = 1600
    const start    = performance.now()

    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1)
      const e = 1 - Math.pow(1 - p, 3) // ease-out cubic
      setCount(Math.round(e * 100))
      if (p < 1) { requestAnimationFrame(tick); return }
      setTimeout(() => setPhase('wipe'), 150)
      setTimeout(() => setPhase('out'),  600)
      setTimeout(() => onDone(),         900)
    }
    requestAnimationFrame(tick)
  }, [onDone])

  return (
    <AnimatePresence>
      {phase !== 'out' && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center select-none overflow-hidden"
          style={{ background: '#0d0d0d' }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeIn' } }}
        >
          {/* Ambient blobs */}
          <motion.div
            className="absolute pointer-events-none"
            style={{
              width: 480, height: 480, borderRadius: '50%',
              background: 'radial-gradient(circle, #F97316 0%, transparent 68%)',
              opacity: 0.11, top: -140, right: -100,
            }}
            animate={{ scale: [1, 1.18, 1], opacity: [0.11, 0.17, 0.11] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute pointer-events-none"
            style={{
              width: 280, height: 280, borderRadius: '50%',
              background: 'radial-gradient(circle, #EA580C 0%, transparent 68%)',
              opacity: 0.09, bottom: -60, left: -60,
            }}
            animate={{ scale: [1, 1.22, 1], opacity: [0.09, 0.14, 0.09] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
          />

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22,1,0.36,1] }}
            className="flex flex-col items-center gap-5 mb-10"
          >
            <motion.div
              className="w-[72px] h-[72px] rounded-[20px] flex items-center justify-center"
              style={{ background: '#F97316' }}
              animate={{ boxShadow: ['0 0 0 0 rgba(249,115,22,0)', '0 0 0 12px rgba(249,115,22,0.12)', '0 0 0 0 rgba(249,115,22,0)'] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
            >
              <svg width="38" height="38" viewBox="0 0 40 40" fill="none">
                <circle cx="20" cy="20" r="14" stroke="white" strokeWidth="3" fill="none"/>
                <circle cx="20" cy="20" r="8" fill="white" opacity="0.25"/>
                <path d="M12 18 Q20 13 28 18 Q20 23 12 18Z" fill="white"/>
                <circle cx="11" cy="11" r="3.5" fill="white"/>
              </svg>
            </motion.div>
            <div className="text-center">
              <p className="font-jakarta font-extrabold text-[28px] tracking-tight text-white leading-none">
                Orlee <span style={{ color: '#F97316' }}>Laundry</span>
              </p>
              <p className="font-inter text-[11px] tracking-[0.32em] uppercase mt-2" style={{ color: 'rgba(255,255,255,0.35)' }}>
                Bersih · Wangi · Rapih
              </p>
            </div>
          </motion.div>

          {/* Progress */}
          <div className="flex flex-col items-center gap-3 w-56">
            <div className="w-full h-[2px] rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
              <motion.div
                className="h-full rounded-full"
                style={{ background: 'linear-gradient(90deg, #EA580C, #F97316)', originX: 0, scaleX: count / 100 }}
                transition={{ duration: 0.04, ease: 'linear' }}
              />
            </div>
            <p className="font-jakarta font-extrabold tabular-nums" style={{ fontSize: 52, color: '#F97316', lineHeight: 1 }}>
              {count}<span style={{ fontSize: 24, color: 'rgba(249,115,22,0.55)' }}>%</span>
            </p>
          </div>

          {/* Wipe curtain */}
          <AnimatePresence>
            {phase === 'wipe' && (
              <motion.div
                key="curtain"
                className="absolute inset-0 pointer-events-none"
                style={{ background: '#F97316', transformOrigin: 'bottom' }}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.42, ease: [0.76,0,0.24,1] }}
              />
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
