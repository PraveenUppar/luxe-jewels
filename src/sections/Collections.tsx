import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import AnchorLink from '@/components/AnchorLink'
import DepthCarousel from '@/components/DepthCarousel'
import Reveal from '@/components/Reveal'
import SectionHeading from '@/components/SectionHeading'
import { collections } from '@/data/collections'
import { useMediaQuery } from '@/hooks/useMediaQuery'

export default function Collections() {
  const [index, setIndex] = useState(0)
  const wide = useMediaQuery('(min-width: 768px)')
  const current = collections[index]

  return (
    <section id="collections" className="container-x py-24 md:py-40">
      <SectionHeading
        eyebrow="The House Collections"
        title="Four lines, one bench"
        intro="Aurelia, Éternelle, Nocturne and Soleil. Each is drawn, cast and finished in the same workshop."
      />

      <Reveal>
        <div className="h-[460px] md:h-[620px]">
          <DepthCarousel
            items={collections.map((c) => ({ image: c.image, alt: `${c.name}: ${c.category}` }))}
            cardWidth={wide ? 380 : 270}
            cardHeight={wide ? 480 : 340}
            radius={2}
            spread={wide ? 150 : 64}
            depth={wide ? 220 : 160}
            visibleCards={wide ? 3 : 2}
            falloff={0.1}
            blur={2}
            tint="#0c0b0a"
            onChange={(i) => setIndex(i)}
          />
        </div>
      </Reveal>

      <div className="mt-10 min-h-48 text-center md:mt-14">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto flex max-w-md flex-col items-center gap-4"
          >
            <p className="text-xs uppercase tracking-[0.4em] text-gold">{current.category}</p>
            <h3 className="text-4xl md:text-6xl">{current.name}</h3>
            <p className="text-muted-foreground">{current.description}</p>
            <AnchorLink
              id="contact"
              className="mt-2 border-b border-gold/60 pb-1 text-xs uppercase tracking-[0.3em] text-gold transition-colors hover:border-gold hover:text-gold-soft"
            >
              Enquire about {current.name}
            </AnchorLink>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
