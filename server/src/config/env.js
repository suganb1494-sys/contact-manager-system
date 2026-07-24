import 'dotenv/config'

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT || 5000),
  mongoUri:
    process.env.MONGODB_URI ||
    'mongodb://127.0.0.1:27017/contact_manager',
  jwtSecret:
    process.env.JWT_SECRET || 'development-only-change-this-secret',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  maxFileSize: Number(process.env.MAX_FILE_SIZE_MB || 2) * 1024 * 1024,
  smtp: {
    host: process.env.SMTP_HOST || '',
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
    from: process.env.EMAIL_FROM || 'Contact Manager <no-reply@example.com>',
  },
}

env.isProduction = env.nodeEnv === 'production'
env.isEmailConfigured = Boolean(
  env.smtp.host && env.smtp.user && env.smtp.pass,
)

if (env.isProduction && env.jwtSecret.startsWith('development')) {
  throw new Error('A secure JWT_SECRET is required in production')
}

if (env.isProduction && !env.isEmailConfigured) {
  throw new Error('SMTP configuration is required in production')
}
