import { useEffect, useRef } from 'react'
import Reveal from '@/components/Reveal'
import SectionHeading from '@/components/SectionHeading'
import { useMediaQuery } from '@/hooks/useMediaQuery'

const films = [
  {
    video: '/media/hero-loop.mp4',
    poster: '/media/hero-desktop.webp',
    alt: 'A champagne-gold diamond solitaire pendant resting on black marble',
    title: 'The Pendant',
    note: 'Cast and polished by hand',
  },
  {
    video: '/media/eternelle-loop.mp4',
    poster: '/media/collection-eternelle.webp',
    alt: 'A gold solitaire ring with a round brilliant diamond',
    title: 'The Éternelle Solitaire',
    note: 'Set by hand, one stone at a time',
  },
]

/** A framed screen: still image on phones and for reduced motion, a looping video otherwise. */
function Screen({ video, poster, alt }: { video: string; poster: string; alt: string }) {
  const wide = useMediaQuery('(min-width: 768px)')
  const calm = useMediaQuery('(prefers-reduced-motion: reduce)')
  const playVideo = wide && !calm
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? el.play().catch(() => {}) : el.pause()),
      { threshold: 0.3 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [playVideo])

  return (
    <div className="relative aspect-video w-full overflow-hidden border border-gold/30 bg-ink-raised p-2 md:p-3">
      <div className="relative size-full overflow-hidden">
        <img src={poster} alt={alt} loading="lazy" className="absolute inset-0 size-full object-cover" />
        {playVideo && (
          <video
            ref={ref}
            src={video}
            poster={poster}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden
            className="absolute inset-0 size-full object-cover"
          />
        )}
      </div>
    </div>
  )
}

export default function Films() {
  return (
    <section id="films" className="container-x py-24 md:py-40">
      <SectionHeading
        eyebrow="In Motion"
        title="Light on gold"
        intro="Two pieces from the bench, turning in the light."
      />
      <div className="grid gap-12 md:grid-cols-2 md:gap-8">
        {films.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.12}>
            <Screen video={f.video} poster={f.poster} alt={f.alt} />
            <div className="mt-5 flex flex-col gap-1">
              <h3 className="font-display text-2xl">{f.title}</h3>
              <p className="text-xs uppercase tracking-[0.3em] text-gold">{f.note}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
