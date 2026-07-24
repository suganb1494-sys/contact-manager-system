import app from './app.js'
import { connectDatabase } from './config/database.js'
import { env } from './config/env.js'
import { verifyEmailConnection } from './utils/sendEmail.js'

async function start() {
  await connectDatabase()

  if (env.isEmailConfigured) {
    try {
      await verifyEmailConnection()
      console.log('Email service connected')
    } catch (error) {
      console.error('Email service connection failed:', error.message)
    }
  } else {
    console.warn('SMTP is not configured; reset emails will be logged only')
  }

  const server = app.listen(env.port, () => {
    console.log(`API listening on port ${env.port}`)
  })

  const shutdown = signal => {
    console.log(`${signal} received`)
    server.close(() => process.exit(0))
  }

  process.on('SIGTERM', () => shutdown('SIGTERM'))
  process.on('SIGINT', () => shutdown('SIGINT'))
}

start().catch(error => {
  console.error('Startup failed', error)
  process.exit(1)
})
