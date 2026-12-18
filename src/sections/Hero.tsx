import { useState } from 'react'
import AnchorLink from '@/components/AnchorLink'
import ParticleRays from '@/components/ParticleRays'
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
          // 1080p loop; the generator watermark is already removed from the pixels (npm run video).
          <video
            src="/media/hero-loop.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden
            onCanPlay={() => setVideoReady(true)}
            className={`absolute inset-0 size-full object-cover transition-opacity duration-1000 ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* gold light rays and drifting dust, screened over the photo and video */}
        {!calm && (
          <div aria-hidden className="pointer-events-none absolute inset-0 mix-blend-screen">
            <ParticleRays
              color="#c9a96a"
              particleColor="#e2cc9c"
              originX={wide ? 0.68 : 0.55}
              angle={wide ? 6 : 0}
              rayCount={wide ? 9 : 6}
              intensity={wide ? 0.85 : 0.55}
              particleCount={wide ? 9000 : 3500}
              particleSize={wide ? 1 : 1.2}
              sparkle={0.8}
            />
          </div>
        )}

        {/* scrims keep the headline readable over the image */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/10 to-transparent md:bg-gradient-to-r md:from-ink/85 md:via-ink/35 md:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink to-transparent md:h-40" />
      </div>

      <div className="container-x">
        <Reveal>
          <p className="mb-6 text-xs uppercase tracking-[0.4em] text-gold">Maison de Joaillerie · Est. 1952</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="max-w-3xl text-5xl md:text-7xl">{site.tagline}</h1>
        </Reveal>
        <Reveal delay={0.18}>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-ivory/75 md:text-base">
            Three generations at the bench. Every piece is cast, set and finished by hand in our single atelier.
          </p>
        </Reveal>
        <Reveal delay={0.28}>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <AnchorLink
              id="collections"
              className="bg-gold px-8 py-4 text-center text-xs uppercase tracking-[0.3em] text-ink transition-colors hover:bg-gold-soft"
            >
              View the Collections
            </AnchorLink>
            <AnchorLink
              id="contact"
              className="border border-gold/60 px-8 py-4 text-center text-xs uppercase tracking-[0.3em] text-gold transition-colors hover:bg-gold hover:text-ink"
            >
              Book a Private Viewing
            </AnchorLink>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
