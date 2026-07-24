import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft, Check, CheckCircle2, Eye, EyeOff, KeyRound, LoaderCircle,
} from 'lucide-react'
import { resetPassword } from '../services/authService'

const rules = [
  ['At least 8 characters', value => value.length >= 8],
  ['One uppercase letter', value => /[A-Z]/.test(value)],
  ['One lowercase letter', value => /[a-z]/.test(value)],
  ['One number', value => /[0-9]/.test(value)],
  ['One special character', value => /[^A-Za-z0-9]/.test(value)],
]

export default function ResetPassword() {
  const { token = '' } = useParams()
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const checks = useMemo(
    () => rules.map(([label, test]) => ({ label, passed: test(password) })),
    [password],
  )
  const strength = checks.filter(item => item.passed).length
  const passwordsMatch =
    Boolean(confirmPassword) && password === confirmPassword

  const submit = async event => {
    event.preventDefault()
    setError('')

    if (strength !== rules.length) {
      setError('Your password does not meet all security requirements.')
      return
    }
    if (!passwordsMatch) {
      setError('Passwords do not match.')
      return
    }

    try {
      setLoading(true)
      await resetPassword(token, password, confirmPassword)
      setSuccess(true)
      window.setTimeout(() => navigate('/login', { replace: true }), 2500)
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          'The reset link is invalid or has expired.',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-recovery-page">
      <section className="recovery-card">
        <span className="recovery-icon"><KeyRound size={25} /></span>
        <p className="recovery-eyebrow">SECURE PASSWORD RESET</p>
        <h1>Create a new password</h1>
        <p className="recovery-copy">
          Choose a strong password you haven’t used for this account before.
        </p>

        {success ? (
          <div className="recovery-success" role="status">
            <CheckCircle2 size={22} />
            <div>
              <strong>Password updated</strong>
              <p>Your reset link has been used and cannot be reused.</p>
              <small>Redirecting you to Login…</small>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <label className="block mb-4">
              <span className="label">New password</span>
              <span className="recovery-input">
                <KeyRound size={18} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={password}
                  onChange={event => setPassword(event.target.value)}
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(value => !value)}
                  aria-label={showPassword ? 'Hide passwords' : 'Show passwords'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </span>
            </label>

            <div className="strength-meter" aria-label={`Password strength ${strength} of 5`}>
              {rules.map((_, index) => <i className={index < strength ? 'active' : ''} key={index} />)}
            </div>
            <div className="password-rules">
              {checks.map(item => (
                <span className={item.passed ? 'passed' : ''} key={item.label}>
                  <Check size={13} /> {item.label}
                </span>
              ))}
            </div>

            <label className="block mb-4 mt-5">
              <span className="label">Confirm password</span>
              <span className="recovery-input">
                <KeyRound size={18} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={event => setConfirmPassword(event.target.value)}
                  disabled={loading}
                />
              </span>
            </label>

            {confirmPassword && !passwordsMatch && (
              <p className="form-error" role="alert">Passwords do not match.</p>
            )}
            {error && <p className="form-error" role="alert">{error}</p>}

            <button className="btn btn-primary w-full" disabled={loading}>
              {loading ? <><LoaderCircle className="spin" size={18} /> Updating…</> : 'Reset password'}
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
