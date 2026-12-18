import FlexCarousel from '@/components/FlexCarousel'
import Reveal from '@/components/Reveal'
import SectionHeading from '@/components/SectionHeading'
import { pieces } from '@/data/pieces'
import { useMediaQuery } from '@/hooks/useMediaQuery'

export default function Pieces() {
  const wide = useMediaQuery('(min-width: 768px)')
  const calm = useMediaQuery('(prefers-reduced-motion: reduce)')
  // The WebGL carousel is desktop-only; phones get a light scroll-snap strip instead.
  const webgl = wide && !calm

  return (
    <section id="pieces" className="py-24 md:py-40">
      <div className="container-x">
        <SectionHeading
          eyebrow="Signature Pieces"
          title="From the bench, this season"
          intro="A closer look at eight pieces our atelier is proudest of."
        />
      </div>

      {webgl ? (
        <Reveal>
          <div className="h-[680px] w-full">
            <FlexCarousel
              items={pieces.map(({ src, title, subtitle, alt }) => ({ src, title, subtitle, alt }))}
              fit="portrait"
              preset="arch"
              captureWheel={false}
            />
          </div>
        </Reveal>
      ) : (
        <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {pieces.map((p) => (
            <li key={p.title} className="w-[72%] shrink-0 snap-center">
              <img src={p.src} alt={p.alt} loading="lazy" className="aspect-[4/5] w-full object-cover" />
              <p className="mt-4 font-display text-2xl">{p.title}</p>
              <p className="text-xs uppercase tracking-[0.25em] text-gold">{p.subtitle}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
