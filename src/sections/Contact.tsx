import Placeholder from '@/components/Placeholder'
import SectionHeading from '@/components/SectionHeading'

export default function Contact() {
  return (
    <section id="contact" className="container-x py-24 md:py-40">
      <SectionHeading
        eyebrow="Private Viewing"
        title="An appointment, just for you"
        intro="Visit the atelier or arrange a private presentation. We will respond within one business day."
      />
      <Placeholder label="Appointment form" />
    </section>
  )
}
