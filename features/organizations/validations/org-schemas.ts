import { z } from 'zod'

export const organizationSignupSchema = z.object({
  // Company Information
  companyName: z.string().min(2, 'Company name must be at least 2 characters'),
  website: z.string().url('Please enter a valid website URL').optional().or(z.literal('')),
  industry: z.string().min(1, 'Please select an industry'),
  companySize: z.enum(['1-10', '11-50', '51-200', '201-1000', '1000+'], {
    message: 'Please select company size'
  }),
  city: z.string().optional(),
  country: z.string().min(1, 'Please select a country'),
  
  // Admin User Information
  adminName: z.string().min(2, 'Admin name must be at least 2 characters'),
  adminEmail: z.string().email('Please enter a valid email address'),
  adminPassword: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password must contain at least one uppercase letter, one lowercase letter, and one number'),
  confirmPassword: z.string(),
  
  // Billing Information
  planType: z.enum(['starter', 'professional', 'enterprise']),
  billingInterval: z.enum(['monthly', 'yearly']),
  
  // Legal
  acceptTerms: z.boolean().refine(val => val === true, 'You must accept the terms and conditions'),
  acceptPrivacy: z.boolean().refine(val => val === true, 'You must accept the privacy policy'),
}).refine(data => data.adminPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
})

export const organizationLoginSchema = z.object({
  companyId: z.string().optional(),
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters').optional(),
  rememberMe: z.boolean().optional(),
})

export const organizationMagicLinkSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
})

export const teamInvitationSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  role: z.enum(['member', 'manager', 'admin'], {
    message: 'Please select a role'
  }),
  personalMessage: z.string().max(500, 'Message must be less than 500 characters').optional(),
})

export const organizationUpdateSchema = z.object({
  name: z.string().min(2, 'Company name must be at least 2 characters').optional(),
  website: z.string().url('Please enter a valid website URL').optional().or(z.literal('')),
  city: z.string().optional(),
  country: z.string().optional(),
  logo_url: z.string().url('Please enter a valid logo URL').optional().or(z.literal('')),
})

// Industry options
export const INDUSTRIES = [
  'Technology',
  'Healthcare',
  'Finance',
  'Education',
  'Manufacturing',
  'Retail',
  'Consulting',
  'Real Estate',
  'Non-Profit',
  'Government',
  'Media & Entertainment',
  'Transportation',
  'Energy',
  'Agriculture',
  'Other'
] as const

// Country options (subset)
export const COUNTRIES = [
  'United States',
  'Canada',
  'United Kingdom',
  'Germany',
  'France',
  'Australia',
  'Japan',
  'Singapore',
  'India',
  'Brazil',
  'Mexico',
  'Netherlands',
  'Sweden',
  'Switzerland',
  'Other'
] as const

export type OrganizationSignupFormData = z.infer<typeof organizationSignupSchema>
export type OrganizationLoginFormData = z.infer<typeof organizationLoginSchema>
export type TeamInvitationFormData = z.infer<typeof teamInvitationSchema>
export type OrganizationUpdateFormData = z.infer<typeof organizationUpdateSchema>
