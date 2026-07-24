import crypto from 'crypto'
import User from '../models/User.js'
import ApiError from '../utils/ApiError.js'
import { createToken } from '../utils/token.js'
import { env } from '../config/env.js'
import { sendEmail } from '../utils/sendEmail.js'

const GENERIC_FORGOT_MESSAGE =
  'If an account exists for that email, password reset instructions have been sent.'

const safeUser = user => ({
  id: user.id,
  name: user.name,
  email: user.email,
  avatar: user.avatar,
  role: user.role,
})

export async function register(req, res) {
  const user = await User.create(req.validated.body)
  res.status(201).json({
    success: true,
    data: { token: createToken(user), user: safeUser(user) },
  })
}

export async function login(req, res) {
  const user = await User.findOne({
    email: req.validated.body.email,
  }).select('+password')

  if (!user || !(await user.comparePassword(req.validated.body.password))) {
    throw new ApiError(401, 'Invalid email or password')
  }

  user.lastLoginAt = new Date()
  await user.save({ validateBeforeSave: false })

  res.json({
    success: true,
    data: { token: createToken(user), user: safeUser(user) },
  })
}

export function me(req, res) {
  res.json({ success: true, data: { user: safeUser(req.user) } })
}

export async function forgotPassword(req, res) {
  const { email } = req.validated.body
  const user = await User.findOne({ email })

  if (user) {
    const resetToken = user.createPasswordResetToken()
    await user.save({ validateBeforeSave: false })

    const resetUrl = `${env.clientUrl.replace(/\/$/, '')}/reset-password/${resetToken}`

    try {
      await sendEmail({
        to: user.email,
        subject: 'Reset your Contact Manager password',
        text: [
          `Hello ${user.name},`,
          '',
          'We received a request to reset your Contact Manager password.',
          `Open this link within 15 minutes: ${resetUrl}`,
          '',
          'If you did not request this, you can safely ignore this email.',
        ].join('\n'),
        html: `
          <div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;color:#182036">
            <h2 style="color:#5544e7">Reset your password</h2>
            <p>Hello ${escapeHtml(user.name)},</p>
            <p>We received a request to reset your Contact Manager password.</p>
            <p>
              <a href="${resetUrl}" style="display:inline-block;background:#5b4be8;color:#fff;text-decoration:none;padding:12px 20px;border-radius:10px;font-weight:700">
                Reset password
              </a>
            </p>
            <p style="font-size:13px;color:#667085">This link expires in 15 minutes and can be used only once.</p>
            <p style="font-size:13px;color:#667085">If you did not request this, you can safely ignore this email.</p>
          </div>
        `,
      })
    } catch (error) {
      // Keep the public response identical so account existence cannot be inferred.
      console.error('[email] Password reset email failed:', error.message)
    }
  }

  res.json({ success: true, message: GENERIC_FORGOT_MESSAGE })
}

export async function resetPassword(req, res) {
  const { token } = req.validated.params
  const { password } = req.validated.body
  const tokenHash = crypto.createHash('sha256').update(token).digest('hex')

  const user = await User.findOne({
    passwordResetToken: tokenHash,
    passwordResetExpiresAt: { $gt: new Date() },
  }).select('+passwordResetToken +passwordResetExpiresAt')

  if (!user) {
    throw new ApiError(400, 'Reset link is invalid or has expired')
  }

  user.password = password
  user.passwordResetToken = undefined
  user.passwordResetExpiresAt = undefined
  await user.save()

  res.json({
    success: true,
    message: 'Password reset successful. You can now sign in.',
  })
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')
}
