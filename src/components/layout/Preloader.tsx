import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { site } from '@/lib/site'

const KEY = 'luxe-preloader-seen'

/** Brand intro. Plays once per browser session; skipped for reduced motion. */
export default function Preloader() {
  const [done, setDone] = useState(() => {
    if (typeof window === 'undefined') return true
    return (
      sessionStorage.getItem(KEY) === '1' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
  })
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (done || !root.current) return
    document.documentElement.style.overflow = 'hidden'

    const ctx = gsap.context(() => {
      gsap
        .timeline({
          onComplete: () => {
            sessionStorage.setItem(KEY, '1')
            document.documentElement.style.overflow = ''
            setDone(true)
          },
        })
        .from('.pl-word', { yPercent: 110, duration: 1, ease: 'power4.out', stagger: 0.12 })
        .from('.pl-line', { scaleX: 0, duration: 0.9, ease: 'power3.inOut' }, '-=0.5')
        .to('.pl-content', { opacity: 0, duration: 0.5, delay: 0.3 })
        .to(root.current, { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, '-=0.1')
    }, root)

    return () => {
      ctx.revert()
      document.documentElement.style.overflow = ''
    }
  }, [done])

  if (done) return null

  const words = site.name.split(' ')

  return (
    <div
      ref={root}
      aria-hidden
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink"
    >
      <div className="pl-content flex flex-col items-center gap-6">
        <div className="flex gap-4 font-display text-4xl uppercase tracking-[0.35em] text-ivory md:text-6xl">
          {words.map((w) => (
            <span key={w} className="overflow-hidden">
              <span className="pl-word inline-block">{w}</span>
            </span>
          ))}
        </div>
        <div className="pl-line h-px w-40 origin-left bg-gold md:w-64" />
      </div>
    </div>
  )
}
