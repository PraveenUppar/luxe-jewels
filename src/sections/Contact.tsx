import AppointmentForm from '@/components/AppointmentForm'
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
        eyebrow="Private Viewing"
        title="An appointment, just for you"
        intro="Visit the atelier or arrange a private presentation. We will respond within one business day."
      />

      <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <Reveal>
          <div className="flex flex-col gap-10">
            <img
              src="/media/contact-room.webp"
              alt="An intimate private viewing room with two velvet chairs and a marble table"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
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
