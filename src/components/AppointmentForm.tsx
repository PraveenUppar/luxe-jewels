import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { collections } from '@/data/collections'

// Underlined, borderless fields to match the editorial look.
const field =
  'h-12 rounded-none border-0 border-b border-border bg-transparent px-0 text-base shadow-none focus-visible:border-gold focus-visible:ring-0 dark:bg-transparent'
const labelCls = 'text-xs font-normal uppercase tracking-[0.25em] text-muted-foreground'

const interests = [...collections.map((c) => c.name), 'Not sure yet']

const today = new Date().toISOString().split('T')[0]

type Status = 'idle' | 'sending' | 'sent'

export default function AppointmentForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [name, setName] = useState('')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    setName(String(data.name).split(' ')[0])
    setStatus('sending')
    // Demo only: nothing is sent anywhere. To go live, POST `data` to a form
    // endpoint here (e.g. Formspree or Web3Forms, both have free tiers).
    await new Promise((r) => setTimeout(r, 900))
    setStatus('sent')
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status === 'sent' ? (
        <motion.div
          key="done"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex min-h-[36rem] flex-col justify-center gap-5"
          role="status"
        >
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Request received</p>
          <h3 className="text-4xl md:text-5xl">Thank you, {name}.</h3>
          <p className="max-w-sm text-muted-foreground">
            A member of the atelier will be in touch within one business day to confirm your private viewing.
          </p>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="self-start border-b border-gold/60 pb-1 text-xs uppercase tracking-[0.3em] text-gold transition-colors hover:border-gold"
          >
            Send another request
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={onSubmit}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col gap-8"
        >
          <div className="grid gap-8 md:grid-cols-2">
            <div className="flex flex-col gap-1">
              <Label htmlFor="name" className={labelCls}>Full name</Label>
              <Input id="name" name="name" autoComplete="name" required className={field} />
            </div>
            <div className="flex flex-col gap-1">
              <Label htmlFor="email" className={labelCls}>Email</Label>
              <Input id="email" name="email" type="email" autoComplete="email" required className={field} />
            </div>
            <div className="flex flex-col gap-1">
              <Label htmlFor="phone" className={labelCls}>Phone (optional)</Label>
              <Input id="phone" name="phone" type="tel" autoComplete="tel" className={field} />
            </div>
            <div className="flex flex-col gap-1">
              <Label htmlFor="date" className={labelCls}>Preferred date</Label>
              <Input id="date" name="date" type="date" min={today} className={`${field} [color-scheme:dark]`} />
            </div>
          </div>

          <fieldset className="flex flex-col gap-4">
            <legend className={`${labelCls} mb-4`}>I am interested in</legend>
            <div className="flex flex-wrap gap-3">
              {interests.map((item, i) => (
                <label key={item} className="cursor-pointer">
                  <input
                    type="radio"
                    name="interest"
                    value={item}
                    defaultChecked={i === 0}
                    className="peer sr-only"
                  />
                  <span className="block border border-border px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-ivory/80 transition-colors hover:border-gold/60 peer-checked:border-gold peer-checked:bg-gold peer-checked:text-ink peer-focus-visible:ring-2 peer-focus-visible:ring-gold/60">
                    {item}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="flex flex-col gap-1">
            <Label htmlFor="message" className={labelCls}>Message (optional)</Label>
            <Textarea
              id="message"
              name="message"
              rows={3}
              className="min-h-24 rounded-none border-0 border-b border-border bg-transparent px-0 text-base shadow-none focus-visible:border-gold focus-visible:ring-0 dark:bg-transparent"
            />
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="self-start bg-gold px-10 py-4 text-xs uppercase tracking-[0.3em] text-ink transition-colors hover:bg-gold-soft disabled:opacity-60"
          >
            {status === 'sending' ? 'Sending…' : 'Request a viewing'}
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  )
}
