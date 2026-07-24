import { z } from 'zod'

const id = z.string().regex(/^[a-f\d]{24}$/i, 'Invalid identifier')
const email = z.string().trim().toLowerCase().email().max(150)
const strongPassword = z
  .string()
  .min(8, 'Password must contain at least 8 characters')
  .max(72, 'Password must not exceed 72 characters')
  .regex(/[a-z]/, 'Password must contain a lowercase letter')
  .regex(/[A-Z]/, 'Password must contain an uppercase letter')
  .regex(/[0-9]/, 'Password must contain a number')
  .regex(/[^A-Za-z0-9]/, 'Password must contain a special character')

export const register = z.object({
  body: z.object({
    name: z.string().trim().min(2).max(80),
    email,
    password: strongPassword,
  }),
})

export const login = z.object({
  body: z.object({ email, password: z.string().min(1) }),
})

export const forgotPassword = z.object({
  body: z.object({ email }).strict(),
})

export const resetPassword = z.object({
  params: z.object({
    token: z.string().regex(/^[a-f0-9]{64}$/i, 'Invalid reset token'),
  }),
  body: z
    .object({
      password: strongPassword,
      confirmPassword: z.string(),
    })
    .strict()
    .refine(data => data.password === data.confirmPassword, {
      message: 'Passwords do not match',
      path: ['confirmPassword'],
    }),
})

export const category = z.object({
  body: z.object({
    name: z.string().trim().min(1).max(40),
    color: z.string().regex(/^#[0-9A-Fa-f]{6}$/).default('#6366F1'),
    description: z.string().trim().max(250).default(''),
  }),
})

const address = z
  .object({
    street: z.string().max(150).default(''),
    city: z.string().max(80).default(''),
    state: z.string().max(80).default(''),
    postalCode: z.string().max(20).default(''),
    country: z.string().max(80).default(''),
  })
  .default({})

export const contact = z.object({
  body: z.object({
    firstName: z.string().trim().min(1).max(60),
    lastName: z.string().trim().max(60).default(''),
    email: z.union([email, z.literal('')]).default(''),
    phone: z.string().trim().min(3).max(30),
    alternatePhone: z.string().trim().max(30).default(''),
    company: z.string().trim().max(100).default(''),
    jobTitle: z.string().trim().max(100).default(''),
    address,
    birthday: z.string().optional().nullable(),
    notes: z.string().trim().max(2000).default(''),
    categoryId: id.optional().nullable(),
    isFavorite: z.boolean().default(false),
  }),
})
