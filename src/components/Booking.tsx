import { useEffect } from 'react'
import { ArrowRight, CalendarDays, CheckCircle2, Clock } from 'lucide-react'
import { BOOKING } from '../constants'
import { Reveal } from './shared'

const WIDGET_SCRIPT = 'https://assets.calendly.com/assets/external/widget.js'
const WIDGET_STYLES = 'https://assets.calendly.com/assets/external/widget.css'

const POINTS = [
  { icon: Clock, text: '30 minutes, no obligation' },
  { icon: CalendarDays, text: 'Pick any free time that suits you' },
  { icon: CheckCircle2, text: 'Confirmed straight to your inbox' },
]

/** Full-width booking band with the Calendly calendar embedded. */
export default function Booking() {
  useEffect(() => {
    if (!document.querySelector(`link[href="${WIDGET_STYLES}"]`)) {
      const link = document.createElement('link')
      link.rel = 'stylesheet'
      link.href = WIDGET_STYLES
      document.head.appendChild(link)
    }
    if (!document.querySelector(`script[src="${WIDGET_SCRIPT}"]`)) {
      const script = document.createElement('script')
      script.src = WIDGET_SCRIPT
      script.async = true
      document.body.appendChild(script)
    }
  }, [])

  return (
    <Reveal>
      <div className="grid gap-10 rounded-[28px] bg-paper p-6 sm:rounded-[36px] sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
        <div className="lg:col-span-4">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-subtle">Book a visit</p>
          <h3 className="mt-4 font-sans text-3xl font-normal uppercase tracking-[-0.03em] text-ink sm:text-4xl">{BOOKING.heading}</h3>
          <p className="mt-5 text-base leading-relaxed text-muted">{BOOKING.description}</p>
          <ul className="mt-8 flex flex-col gap-4">
            {POINTS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-4 text-sm font-medium text-ink">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-canvas text-accent">
                  <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </span>
                {text}
              </li>
            ))}
          </ul>
          <a
            href={BOOKING.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:bg-ink"
          >
            Open in a new tab
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="overflow-hidden rounded-3xl bg-white lg:col-span-8">
          <div
            className="calendly-inline-widget"
            data-url={BOOKING.url}
            style={{ minWidth: '320px', height: '720px' }}
          />
        </div>
      </div>
    </Reveal>
  )
}
