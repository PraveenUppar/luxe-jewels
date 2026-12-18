import Reveal from './Reveal'

type Props = {
  eyebrow: string
  title: string
  intro?: string
}

/** Shared heading block for every section. */
export default function SectionHeading({ eyebrow, title, intro }: Props) {
  return (
    <div className="mb-12 md:mb-16">
      <Reveal>
        <p className="mb-5 text-xs uppercase tracking-[0.4em] text-gold">{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="max-w-3xl text-5xl md:text-7xl">{title}</h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.2}>
          <p className="mt-8 max-w-xl text-base text-muted-foreground md:text-lg">{intro}</p>
        </Reveal>
      )}
    </div>
  )
}
