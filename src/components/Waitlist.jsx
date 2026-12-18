import { useState } from 'react'
import content from '../content.js'

const STORAGE_KEY = 'world-now-waitlist'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function normalizeEmail(email) {
  return email.trim().toLowerCase()
}

function readWaitlist() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === null) {
      return { emails: [], failed: false }
    }

    const parsed = JSON.parse(stored)
    if (!Array.isArray(parsed)) {
      return { emails: [], failed: true }
    }

    const emails = [...new Set(
      parsed
        .filter((email) => typeof email === 'string')
        .map(normalizeEmail)
        .filter(Boolean),
    )]

    return { emails, failed: false }
  } catch {
    return { emails: [], failed: true }
  }
}

function Waitlist() {
  const [email, setEmail] = useState('')
  const [waitlist, setWaitlist] = useState(() => {
    const result = readWaitlist()
    return {
      attendeeCount: result.emails.length,
      feedback: result.failed
        ? { type: 'error', message: content.waitlist.readError }
        : null,
    }
  })
  const { attendeeCount, feedback } = waitlist

  function handleSubmit(event) {
    event.preventDefault()

    const normalizedEmail = normalizeEmail(email)
    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setWaitlist((current) => ({
        ...current,
        feedback: { type: 'validation', message: content.waitlist.error },
      }))
      return
    }

    const result = readWaitlist()
    if (result.failed) {
      setWaitlist((current) => ({
        ...current,
        feedback: { type: 'error', message: content.waitlist.readError },
      }))
      return
    }

    if (result.emails.includes(normalizedEmail)) {
      setWaitlist((current) => ({
        ...current,
        feedback: { type: 'error', message: content.waitlist.duplicate },
      }))
      return
    }

    const emails = [...result.emails, normalizedEmail]
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(emails))
    } catch {
      setWaitlist((current) => ({
        ...current,
        feedback: { type: 'error', message: content.waitlist.saveError },
      }))
      return
    }

    setWaitlist({
      attendeeCount: emails.length,
      feedback: { type: 'success', message: content.waitlist.done },
    })
    setEmail('')
  }

  return (
    <section className="waitlist-section" id="waitlist">
      <div className="waitlist-panel">
        <div className="waitlist-copy">
          <p className="eyebrow">{content.waitlist.eyebrow}</p>
          <h2>{content.waitlist.title}</h2>
          <p className="waitlist-description">{content.waitlist.description}</p>
        </div>
        <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="waitlist-email">{content.waitlist.emailLabel}</label>
          <div className="waitlist-controls">
            <input
              id="waitlist-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={content.waitlist.emailPlaceholder}
              autoComplete="email"
              aria-invalid={feedback?.type === 'validation'}
              aria-describedby="waitlist-feedback"
            />
            <button type="submit">{content.waitlist.submit}</button>
          </div>
          <p
            className={`waitlist-feedback${feedback?.type === 'error' || feedback?.type === 'validation' ? ' waitlist-feedback-error' : ''}`}
            id="waitlist-feedback"
            aria-live="polite"
            role={feedback?.type === 'error' || feedback?.type === 'validation' ? 'alert' : 'status'}
          >
            {feedback?.message ?? ''}
          </p>
          <p className="waitlist-count">
            {content.waitlist.count.replace('{count}', attendeeCount)}
          </p>
        </form>
      </div>
    </section>
  )
}

export default Waitlist
