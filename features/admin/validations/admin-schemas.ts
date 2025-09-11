import { z } from 'zod'

export const adminLoginSchema = z.object({
  email: z.string().email('Please enter a valid admin email address'),
  password: z.string().min(8, 'Password must be at least 8 characters').optional(),
  adminToken: z.string().min(32, 'Invalid admin token').optional(),
  twoFactorCode: z.string().length(6, 'Two-factor code must be 6 digits').optional(),
}).refine(
  (data) => data.password || data.adminToken,
  {
    message: 'Either password or admin token is required',
    path: ['password'],
  }
)

export const adminTokenSchema = z.object({
  token: z.string().min(32, 'Invalid admin token'),
  email: z.string().email('Please enter a valid email address'),
})

export const adminTwoFactorSchema = z.object({
  code: z.string().length(6, 'Code must be 6 digits'),
  sessionId: z.string().min(1, 'Session ID required'),
})

// IP whitelist schema for admin access
export const adminIpWhitelistSchema = z.object({
  ipAddress: z.string().regex(/^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/, 'Invalid IP address'),
  description: z.string().min(1, 'Description required'),
  expiresAt: z.string().optional(),
})

export type AdminLoginFormData = z.infer<typeof adminLoginSchema>
export type AdminTokenFormData = z.infer<typeof adminTokenSchema>
export type AdminTwoFactorFormData = z.infer<typeof adminTwoFactorSchema>
export type AdminIpWhitelistFormData = z.infer<typeof adminIpWhitelistSchema>
