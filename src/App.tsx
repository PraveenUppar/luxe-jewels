import { Button } from '@/components/ui/button'

export default function App() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="text-xs uppercase tracking-[0.4em] text-gold">Concept Preview</p>
      <h1 className="font-display text-5xl md:text-7xl">Luxe Jewels</h1>
      <p className="max-w-md text-muted-foreground">
        Fine jewellery, quietly extraordinary. Foundation ready: tokens, fonts and components are wired.
      </p>
      <Button>Book a private viewing</Button>
    </main>
  )
}
