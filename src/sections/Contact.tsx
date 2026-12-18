import AppointmentForm from '@/components/AppointmentForm'
import Lanyard from '@/components/Lanyard'
import Reveal from '@/components/Reveal'
import SectionHeading from '@/components/SectionHeading'

const details = [
  { label: 'Atelier', lines: ['12 Rue de la Lumière', 'By appointment only'] },
  { label: 'Hours', lines: ['Tuesday to Saturday', '10:00 to 18:00'] },
  { label: 'Contact', lines: ['atelier@luxejewels.example', '+00 000 000 0000'] },
]

export default function Contact() {
  return (
    <section id="contact" className="container-x py-24 md:py-40">
      <SectionHeading
        eyebrow="Visit the Maison"
        title="An appointment at the atelier"
        intro="Arrange a private viewing with the family. We reply within one business day."
      />

      <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <Reveal>
          <div className="flex flex-col gap-10">
            {/* a gold pass hangs here and swings when dragged */}
            <div className="relative h-[480px] overflow-hidden border border-gold/20 bg-ink-raised lg:h-[560px]">
              <Lanyard
                frontImage="/media/p3-eternelle-solitaire.webp"
                backImage="/media/p2-lumiere-pendant.webp"
                cardColor="#c9a96a"
                imageFit="contain"
                finish="metallic"
                metal="gold"
                strapColor="#1a1714"
                strapLength={0.45}
                size={0.6}
                breeze={0.1}
                damping={0.85}
              />
              <p className="pointer-events-none absolute inset-x-0 bottom-5 text-center text-xs uppercase tracking-[0.4em] text-gold/80">
                Drag the card
              </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {details.map((d) => (
                <div key={d.label}>
                  <h3 className="mb-3 font-body text-xs uppercase tracking-[0.3em] text-gold">{d.label}</h3>
                  {d.lines.map((l) => (
                    <p key={l} className="text-sm text-ivory/80">
                      {l}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <AppointmentForm />
        </Reveal>
      </div>
    </section>
  )
}
