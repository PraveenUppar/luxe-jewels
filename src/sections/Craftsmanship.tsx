import Placeholder from '@/components/Placeholder'
import SectionHeading from '@/components/SectionHeading'

export default function Craftsmanship() {
  return (
    <section id="craftsmanship" className="border-t border-border bg-ink-raised py-24 md:py-40">
      <div className="container-x">
        <SectionHeading
          eyebrow="Craftsmanship"
          title="Made slowly, by hand"
          intro="Every piece passes through the same quiet atelier, from molten gold to final polish."
        />
        <Placeholder label="Process gallery: Accordion Gallery" className="min-h-96" />
      </div>
    </section>
  )
}
