type Res = {
  status: (code: number) => Res
  json: (body: unknown) => void
}
type Req = { method?: string; body?: unknown }

type Body = {
  name?: unknown
  email?: unknown
  phone?: unknown
  interest?: unknown
  message?: unknown
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function clean(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/** Sends a website enquiry to the team's inbox through Resend. */
export default async function handler(req: Req, res: Res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const body = (req.body ?? {}) as Body
  const name = clean(body.name, 120)
  const email = clean(body.email, 200)
  const phone = clean(body.phone, 40)
  const interest = clean(body.interest, 120)
  const message = clean(body.message, 5000)

  if (!name || !message || !EMAIL_PATTERN.test(email)) {
    return res.status(400).json({ error: 'Please fill in your name, a valid email and a message.' })
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) return res.status(500).json({ error: 'Email is not configured yet.' })

  const to = process.env.CONTACT_TO || 'hello@netwyn.place'
  const from = process.env.CONTACT_FROM || 'Netwyn Website <website@netwyn.place>'

  const rows = [
    ['Name', name],
    ['Email', email],
    ['Phone', phone || '-'],
    ['Interested in', interest || '-'],
  ]
    .map(([label, value]) => `<tr><td><strong>${label}</strong></td><td>${escapeHtml(value)}</td></tr>`)
    .join('')

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `New website enquiry from ${name}`,
        html: `<table>${rows}</table><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || '-'}\nInterested in: ${interest || '-'}\n\n${message}`,
      }),
    })
    if (!response.ok) return res.status(502).json({ error: 'Could not send your message. Please try again.' })
    return res.status(200).json({ ok: true })
  } catch {
    return res.status(502).json({ error: 'Could not send your message. Please try again.' })
  }
}
