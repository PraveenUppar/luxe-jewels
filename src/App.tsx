import { MotionConfig } from 'motion/react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Preloader from '@/components/layout/Preloader'
import SmoothScroll from '@/components/layout/SmoothScroll'
import Collections from '@/sections/Collections'
import Pieces from '@/sections/Pieces'
import Statement from '@/sections/Statement'
import Films from '@/sections/Films'
import Craftsmanship from '@/sections/Craftsmanship'
import Contact from '@/sections/Contact'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <Preloader />
      <Header />
      <main>
        {/* TRIAL ORDER. Original (committed) order: Hero, Ribbon, Collections, Pieces, Statement, Craftsmanship, Contact */}
        <Statement />
        <Pieces />
        <Collections />
        <Films />
        <Craftsmanship />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
