import TextLoop from '@/components/TextLoop'
import { useMediaQuery } from '@/hooks/useMediaQuery'

/** Curved scrolling brand ribbon between the hero and the collections. */
export default function Ribbon() {
  const wide = useMediaQuery('(min-width: 768px)')

  return (
    <div aria-hidden className="relative h-44 overflow-hidden md:h-72">
      {/* the loop keeps a fixed aspect ratio, so centre it and clip the empty top and bottom */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2">
        <TextLoop
          text="Handcrafted in gold • Since 1952 • Three generations • One atelier"
          separator="•"
          shape="wave"
          curviness={wide ? 55 : 40}
          speed={50}
          fontSize={wide ? 26 : 56}
          fontWeight={500}
          letterSpacing={wide ? 6 : 8}
          ribbon
          ribbonColor="#c9a96a"
          ribbonWidth={wide ? 64 : 120}
          color="#0c0b0a"
          pauseOnHover={false}
          className="font-display"
        />
      </div>
    </div>
  )
}
