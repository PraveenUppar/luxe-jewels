import { useState } from 'react'
import AnchorLink from '@/components/AnchorLink'
import Reveal from '@/components/Reveal'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { site } from '@/lib/site'

export default function Hero() {
  // Video is desktop-only: saves mobile data and battery, and respects reduced motion.
  const wide = useMediaQuery('(min-width: 768px)')
  const calm = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [videoReady, setVideoReady] = useState(false)

  return (
    <section
      id="home"
      className="relative flex min-h-svh items-start overflow-hidden pt-32 md:items-center md:pt-0"
    >
      <div className="absolute inset-0 -z-10 bg-ink">
        <picture>
          <source media="(max-width: 767px)" srcSet="/media/hero-mobile.webp" />
          <img
            src="/media/hero-desktop.webp"
            alt="A champagne-gold diamond solitaire pendant resting on black marble"
            fetchPriority="high"
            className="size-full object-cover object-[72%_50%] md:object-center"
          />
        </picture>

        {wide && !calm && (
          <video
            src="/media/hero-loop.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden
            onCanPlay={() => setVideoReady(true)}
            className={`absolute inset-0 size-full origin-top-left scale-[1.12] object-cover transition-opacity duration-1000 ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* scrims keep the headline readable over the image */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/10 to-transparent md:bg-gradient-to-r md:from-ink/85 md:via-ink/35 md:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink to-transparent md:h-40" />
      </div>

      <div className="container-x">
        <Reveal>
          <p className="mb-6 text-xs uppercase tracking-[0.4em] text-gold">High Jewellery</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="max-w-3xl text-6xl md:text-8xl">{site.tagline}</h1>
        </Reveal>
        <Reveal delay={0.25}>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <AnchorLink
              id="collections"
              className="bg-gold px-8 py-4 text-center text-xs uppercase tracking-[0.3em] text-ink transition-colors hover:bg-gold-soft"
            >
              Explore Collections
            </AnchorLink>
            <AnchorLink
              id="contact"
              className="border border-gold/60 px-8 py-4 text-center text-xs uppercase tracking-[0.3em] text-gold transition-colors hover:bg-gold hover:text-ink"
            >
              Private Viewing
            </AnchorLink>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
