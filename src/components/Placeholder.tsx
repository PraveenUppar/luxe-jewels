/** Marks where a section or component will land. Delete as each is built. */
export default function Placeholder({ label, className = '' }: { label: string; className?: string }) {
  return (
    <div
      className={`flex items-center justify-center border border-dashed border-border bg-card/40 px-6 py-24 text-center text-xs uppercase tracking-[0.3em] text-muted-foreground ${className}`}
    >
      {label}
    </div>
  )
}
