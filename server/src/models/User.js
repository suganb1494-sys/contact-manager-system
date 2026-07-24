import crypto from 'crypto'
import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 80,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
      index: true,
      maxlength: 150,
    },
    password: {
      type: String,
      required: true,
      minlength: 8,
      select: false,
    },
    avatar: { type: String, default: null },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    passwordResetToken: { type: String, select: false, index: true },
    passwordResetExpiresAt: { type: Date, select: false },
    lastLoginAt: Date,
  },
  { timestamps: true, versionKey: false },
)

userSchema.pre('save', async function hashPassword() {
  if (!this.isModified('password')) return
  this.password = await bcrypt.hash(this.password, 12)
})

userSchema.methods.comparePassword = function comparePassword(value) {
  return bcrypt.compare(value, this.password)
}

userSchema.methods.createPasswordResetToken = function createPasswordResetToken() {
  const plainToken = crypto.randomBytes(32).toString('hex')

  this.passwordResetToken = crypto
    .createHash('sha256')
    .update(plainToken)
    .digest('hex')
  this.passwordResetExpiresAt = new Date(Date.now() + 15 * 60 * 1000)

  return plainToken
}

export default mongoose.model('User', userSchema)
