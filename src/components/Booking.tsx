import { useEffect } from 'react'
import { BOOKING } from '../constants'

const WIDGET_SCRIPT = 'https://assets.calendly.com/assets/external/widget.js'
const WIDGET_STYLES = 'https://assets.calendly.com/assets/external/widget.css'

/** Embedded Calendly calendar for booking a 30-minute slot. */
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
    <div className="mt-8 overflow-hidden rounded-3xl bg-paper">
      <div className="px-6 pt-6 sm:px-8 sm:pt-8">
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-subtle">{BOOKING.heading}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{BOOKING.description}</p>
      </div>
      <div
        className="calendly-inline-widget mt-4"
        data-url={BOOKING.url}
        style={{ minWidth: '280px', height: '680px' }}
      />
    </div>
  )
}
