import LineSpiral from '@/components/LineSpiral'
import Reveal from '@/components/Reveal'
import { useMediaQuery } from '@/hooks/useMediaQuery'

/** Brand statement over a slow gold line-spiral. Animated background is desktop-only. */
export default function Statement() {
  const wide = useMediaQuery('(min-width: 768px)')
  const calm = useMediaQuery('(prefers-reduced-motion: reduce)')

  return (
    <section id="home" className="relative isolate flex min-h-svh items-center justify-center overflow-hidden border-t border-border bg-ink py-28">
      <div aria-hidden className="absolute inset-0 -z-10">
        {wide && !calm ? (
          <LineSpiral
            colors={['#c9a96a', '#e2cc9c', '#7a6238']}
            speed={0.5}
            glow={0.9}
            brightness={1.5}
            thickness={1.3}
            opacity={0.9}
            mouseInteraction={false}
            clickBurst={false}
            className="size-full"
          />
        ) : (
          <div className="size-full bg-[radial-gradient(ellipse_at_center,#2a2218_0%,#0c0b0a_70%)]" />
        )}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(12,11,10,0.7)_0%,rgba(12,11,10,0.15)_45%,#0c0b0a_100%)]" />
      </div>

      <div className="container-x text-center">
        <Reveal>
          <p className="mb-8 text-xs uppercase tracking-[0.4em] text-gold">Our Promise</p>
        </Reveal>
        <Reveal delay={0.1}>
          <blockquote className="mx-auto max-w-4xl font-display text-4xl italic leading-tight md:text-6xl">
            &ldquo;A piece should begin as a sketch and end as an heirloom.&rdquo;
          </blockquote>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-8 text-sm uppercase tracking-[0.3em] text-ivory/60">The Founder, 1952</p>
        </Reveal>
      </div>
    </section>
  )
}
