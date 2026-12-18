import type { ReactNode } from 'react'
import { scrollToId } from '@/lib/scroll'

type Props = {
  id: string
  className?: string
  children: ReactNode
  onNavigate?: () => void
}

/** In-page link: real href for accessibility, smooth scroll on click. */
export default function AnchorLink({ id, className, children, onNavigate }: Props) {
  return (
    <a
      href={`#${id}`}
      className={className}
      onClick={(e) => {
        e.preventDefault()
        onNavigate?.()
        // let any overlay (mobile menu) release its scroll lock first
        window.setTimeout(() => scrollToId(id), 60)
      }}
    >
      {children}
    </a>
  )
}
