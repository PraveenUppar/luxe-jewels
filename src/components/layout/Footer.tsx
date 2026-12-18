import AnchorLink from '@/components/AnchorLink'
import { site } from '@/lib/site'

export default function Footer() {
  return (
    <footer className="border-t border-border bg-ink-raised">
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:py-24">
        <div className="flex flex-col gap-5">
          <span className="font-display text-3xl uppercase tracking-[0.35em]">{site.name}</span>
          <p className="max-w-xs text-sm text-muted-foreground">{site.tagline}</p>
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-4">
          <h2 className="font-body text-xs uppercase tracking-[0.3em] text-gold">Explore</h2>
          {site.nav.map((l) => (
            <AnchorLink
              key={l.id}
              id={l.id}
              className="text-sm text-ivory/80 transition-colors hover:text-gold"
            >
              {l.label}
            </AnchorLink>
          ))}
        </nav>

        <div className="flex flex-col gap-4">
          <h2 className="font-body text-xs uppercase tracking-[0.3em] text-gold">Atelier</h2>
          {site.footer.contact.map((line) => (
            <p key={line} className="text-sm text-ivory/80">
              {line}
            </p>
          ))}
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-muted-foreground md:flex-row md:justify-between">
          <span>© {site.name}</span>
          <span>{site.disclaimer}</span>
        </div>
      </div>
    </footer>
  )
}
