import { MotionConfig } from 'motion/react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Preloader from '@/components/layout/Preloader'
import SmoothScroll from '@/components/layout/SmoothScroll'
import Hero from '@/sections/Hero'
import Collections from '@/sections/Collections'
import Ribbon from '@/sections/Ribbon'
import Pieces from '@/sections/Pieces'
import Statement from '@/sections/Statement'
import Craftsmanship from '@/sections/Craftsmanship'
import Contact from '@/sections/Contact'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <Preloader />
      <Header />
      <main>
        <Hero />
        <Ribbon />
        <Collections />
        <Pieces />
        <Statement />
        <Craftsmanship />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
