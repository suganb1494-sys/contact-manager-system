import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, KeyRound, LoaderCircle, Mail } from 'lucide-react'
import { requestPasswordReset } from '../services/authService'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async event => {
    event.preventDefault()
    setError('')
    setMessage('')
    const normalizedEmail = email.trim().toLowerCase()

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setError('Enter a valid email address.')
      return
    }

    try {
      setLoading(true)
      const result = await requestPasswordReset(normalizedEmail)
      setMessage(
        result.message ||
          'If an account exists for that email, reset instructions have been sent.',
      )
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          'Unable to process your request. Please try again.',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-recovery-page">
      <section className="recovery-card">
        <span className="recovery-icon"><KeyRound size={25} /></span>
        <p className="recovery-eyebrow">ACCOUNT RECOVERY</p>
        <h1>Forgot your password?</h1>
        <p className="recovery-copy">
          Enter your registered email address and we’ll send you a secure,
          time-limited reset link.
        </p>

        {message ? (
          <div className="recovery-success" role="status">
            <CheckCircle2 size={22} />
            <div>
              <strong>Check your inbox</strong>
              <p>{message}</p>
              <small>The link expires after 15 minutes.</small>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <label className="block mb-5">
              <span className="label">Email address</span>
              <span className="recovery-input">
                <Mail size={18} />
                <input
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={event => setEmail(event.target.value)}
                  disabled={loading}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? 'forgot-error' : undefined}
                />
              </span>
            </label>

            {error && <p id="forgot-error" className="form-error" role="alert">{error}</p>}

            <button className="btn btn-primary w-full" disabled={loading}>
              {loading ? <><LoaderCircle className="spin" size={18} /> Sending…</> : 'Send reset link'}
            </button>
          </form>
        )}

        <Link className="recovery-back" to="/login">
          <ArrowLeft size={16} /> Return to Login
        </Link>
      </section>
    </main>
  )
}
