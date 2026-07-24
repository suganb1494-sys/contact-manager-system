import nodemailer from 'nodemailer'
import { env } from '../config/env.js'

let transporter

function getTransporter() {
  if (!env.isEmailConfigured) return null

  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: env.smtp.host,
      port: env.smtp.port,
      secure: env.smtp.secure,
      auth: {
        user: env.smtp.user,
        pass: env.smtp.pass,
      },
    })
  }

  return transporter
}

export async function sendEmail({ to, subject, text, html }) {
  const mailer = getTransporter()

  if (!mailer) {
    if (!env.isProduction) {
      console.warn('[email] SMTP is not configured. Email was not sent.')
      console.warn(`[email] Recipient: ${to}`)
      console.warn(`[email] ${text}`)
      return { developmentPreview: true }
    }

    throw new Error('Email service is unavailable')
  }

  return mailer.sendMail({
    from: env.smtp.from,
    to,
    subject,
    text,
    html,
  })
}

export async function verifyEmailConnection() {
  const mailer = getTransporter()
  if (!mailer) return false
  await mailer.verify()
  return true
}
