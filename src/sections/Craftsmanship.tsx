import AccordionGallery from '@/components/AccordionGallery'
import Reveal from '@/components/Reveal'
import SectionHeading from '@/components/SectionHeading'
import { craftPillars, craftSteps } from '@/data/craft'
import { useMediaQuery } from '@/hooks/useMediaQuery'

export default function Craftsmanship() {
  const wide = useMediaQuery('(min-width: 768px)')

  return (
    <section id="craftsmanship" className="border-t border-border bg-ink-raised py-24 md:py-40">
      <div className="container-x">
        <SectionHeading
          eyebrow="The Atelier"
          title="Three generations at the bench"
          intro="Since 1952 every piece has passed through the same workshop: stones chosen by eye, gold poured and set by hand."
        />

        <Reveal>
          <AccordionGallery
            items={craftSteps}
            defaultIndex={1}
            height={wide ? 540 : 560}
            gap={wide ? 12 : 10}
            radius={2}
            expandRatio={0.55}
            tilt={wide ? 6 : 0}
            parallax={wide ? 0.5 : 0}
            trigger={wide ? 'hover' : 'click'}
            accentColor="#c9a96a"
            overlayColor="#0c0b0a"
            textColor="#f3ece0"
          />
        </Reveal>

        <div className="mt-16 grid gap-10 md:mt-24 md:grid-cols-3 md:gap-12">
          {craftPillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <div className="border-t border-gold/40 pt-6">
                <h3 className="mb-3 text-3xl">{p.title}</h3>
                <p className="text-sm text-muted-foreground md:text-base">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
