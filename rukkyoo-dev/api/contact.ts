import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)
const fromEmail = process.env.CONTACT_FROM_EMAIL ?? 'Portfolio <onboarding@resend.dev>'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type ContactBody = Partial<Record<'name' | 'email' | 'message' | 'company', unknown>>

const json = (body: object, status: number) => Response.json(body, { status })

export async function POST(request: Request) {
  let body: ContactBody
  try {
    body = (await request.json()) as ContactBody
  } catch {
    return json({ error: 'The request body must be JSON.' }, 400)
  }

  if (body.company) return json({ ok: true }, 200)

  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const email = typeof body.email === 'string' ? body.email.trim() : ''
  const message = typeof body.message === 'string' ? body.message.trim() : ''

  if (!name || name.length > 100) return json({ error: 'Enter your name (up to 100 characters).' }, 400)
  if (!emailPattern.test(email)) return json({ error: 'Enter a valid email address.' }, 400)
  if (!message || message.length > 5000) return json({ error: 'Write a message (up to 5,000 characters).' }, 400)

  const { error } = await resend.emails.send({
    from: fromEmail,
    to: process.env.CONTACT_TO_EMAIL!,
    replyTo: email,
    subject: `Portfolio message from ${name}`,
    text: `${message}\n\n${name} <${email}>`,
  })

  if (error) {
    console.error('Resend failed to send contact email', error)
    return json({ error: "Your message couldn't be sent. Try again, or email me directly." }, 502)
  }

  return json({ ok: true }, 200)
}
