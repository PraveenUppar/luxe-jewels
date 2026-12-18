import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import AnchorLink from '@/components/AnchorLink'
import { site } from '@/lib/site'

const SECTION_IDS = ['home', ...site.nav.map((n) => n.id)]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // highlight the nav item for the section crossing the middle of the viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  // lock page scroll and allow Escape while the menu is open
  useEffect(() => {
    if (!open) return
    const prev = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || open
            ? 'border-b border-border/60 bg-ink/80 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="container-x flex h-16 items-center justify-between md:h-20">
          <AnchorLink
            id="home"
            onNavigate={close}
            className="relative z-[60] font-display text-xl uppercase tracking-[0.35em] text-ivory md:text-2xl"
          >
            {site.name}
          </AnchorLink>

          <nav aria-label="Primary" className="hidden items-center gap-10 md:flex">
            {site.nav.map((item) => (
              <AnchorLink
                key={item.id}
                id={item.id}
                className={`group relative text-xs uppercase tracking-[0.25em] transition-colors ${
                  active === item.id ? 'text-gold' : 'text-ivory/80 hover:text-ivory'
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-px w-full origin-left bg-gold transition-transform duration-500 ${
                    active === item.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </AnchorLink>
            ))}
            <AnchorLink
              id={site.cta.id}
              className="border border-gold/60 px-5 py-2.5 text-xs uppercase tracking-[0.25em] text-gold transition-colors hover:bg-gold hover:text-ink"
            >
              {site.cta.label}
            </AnchorLink>
          </nav>

          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="relative z-[60] -mr-2 flex size-11 flex-col items-center justify-center gap-1.5 md:hidden"
          >
            <span
              className={`h-px w-6 bg-ivory transition-transform duration-300 ${open ? 'translate-y-[3.5px] rotate-45' : ''}`}
            />
            <span
              className={`h-px w-6 bg-ivory transition-transform duration-300 ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`}
            />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            className="fixed inset-0 z-40 flex flex-col justify-between bg-ink px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-28 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <nav aria-label="Mobile" className="flex flex-col gap-6">
              {[{ label: 'Home', id: 'home' }, ...site.nav].map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <AnchorLink
                    id={item.id}
                    onNavigate={close}
                    className={`font-display text-5xl ${active === item.id ? 'text-gold' : 'text-ivory'}`}
                  >
                    {item.label}
                  </AnchorLink>
                </motion.div>
              ))}
            </nav>
            <div className="flex flex-col gap-4">
              <AnchorLink
                id={site.cta.id}
                onNavigate={close}
                className="border border-gold/60 py-4 text-center text-xs uppercase tracking-[0.3em] text-gold"
              >
                {site.cta.label}
              </AnchorLink>
              <p className="text-center text-xs text-muted-foreground">{site.tagline}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
