'use client'

import { useState, useCallback } from 'react'
import dynamic from 'next/dynamic'
import Navbar from '@/components/Navbar'
import Ticker from '@/components/Ticker'
import Hero from '@/components/Hero'
import WhyOrlee from '@/components/WhyOrlee'
import Services from '@/components/Services'
import Pricing from '@/components/Pricing'
import Locations from '@/components/Locations'
import Testimonials from '@/components/Testimonials'
import CtaBanner from '@/components/CtaBanner'
import Footer from '@/components/Footer'
import WaFab from '@/components/WaFab'

const LoadingScreen = dynamic(() => import('@/components/LoadingScreen'), { ssr: false })

export default function Home() {
  const [ready, setReady] = useState(false)
  const handleDone = useCallback(() => setReady(true), [])

  return (
    <>
      <LoadingScreen onDone={handleDone} />

      <div
        className="transition-all duration-500 ease-out"
        style={{ opacity: ready ? 1 : 0, transform: ready ? 'none' : 'translateY(12px)' }}
      >
        <Navbar />
        <Ticker />
        <Hero />
        <WhyOrlee />
        <Services />
        <Pricing />
        <Locations />
        <Testimonials />
        <CtaBanner />
        <Footer />
        <WaFab />
      </div>
    </>
  )
}
