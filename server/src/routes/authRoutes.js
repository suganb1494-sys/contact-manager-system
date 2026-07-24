import { Router } from 'express'
import {
  forgotPassword,
  login,
  me,
  register,
  resetPassword,
} from '../controllers/authController.js'
import { authenticate } from '../middleware/auth.js'
import { validate } from '../middleware/validate.js'
import * as schema from '../validators/schemas.js'

const router = Router()

router.post('/register', validate(schema.register), register)
router.post('/login', validate(schema.login), login)
router.get('/me', authenticate, me)
router.post(
  '/forgot-password',
  validate(schema.forgotPassword),
  forgotPassword,
)
router.post(
  '/reset-password/:token',
  validate(schema.resetPassword),
  resetPassword,
)

export default router
