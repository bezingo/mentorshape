export interface Organization {
  id: number
  name: string
  website?: string
  city?: string
  country?: string
  logo_url?: string
  created_by?: string
  created_at: string
  updated_at: string
}

export interface OrganizationUser {
  id: number
  org_id: number
  user_id: string
  role: string
  created_at: string
}

export interface OrganizationInvitation {
  id: number
  org_id: number
  email: string
  role: string
  token: string
  status: 'pending' | 'accepted' | 'declined' | 'expired'
  invited_by?: string
  invited_user?: string
  created_at: string
  responded_at?: string
}

export interface OrganizationSignupData {
  // Company Information
  companyName: string
  website?: string
  industry: string
  companySize: '1-10' | '11-50' | '51-200' | '201-1000' | '1000+'
  city?: string
  country?: string
  
  // Admin User Information
  adminName: string
  adminEmail: string
  adminRole?: string
  
  // Billing Information
  planType: 'starter' | 'professional' | 'enterprise'
  billingInterval: 'monthly' | 'yearly'
}

export interface OrganizationLoginData {
  companyId?: string
  companyDomain?: string
  email: string
  password?: string
  useOAuth?: boolean
  oauthProvider?: 'google' | 'linkedin'
}

export interface TeamInvitationData {
  email: string
  role: 'member' | 'manager' | 'admin'
  personalMessage?: string
}

export interface SubscriptionPlan {
  id: string
  name: string
  price: number
  interval: 'month' | 'year'
  features: string[]
  userLimit: number
  isPopular?: boolean
}

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 29,
    interval: 'month',
    userLimit: 10,
    features: [
      'Up to 10 team members',
      'Basic mentorship matching',
      'Goal tracking & analytics',
      'Video sessions',
      'Email support'
    ]
  },
  {
    id: 'professional', 
    name: 'Professional',
    price: 99,
    interval: 'month',
    userLimit: 50,
    isPopular: true,
    features: [
      'Up to 50 team members',
      'Advanced AI mentorship matching',
      'Custom goal templates',
      'Advanced analytics & reporting',
      'Integrations (Slack, Teams)',
      'Priority support',
      'Custom branding'
    ]
  },
  {
    id: 'enterprise',
    name: 'Enterprise', 
    price: 299,
    interval: 'month',
    userLimit: -1, // Unlimited
    features: [
      'Unlimited team members',
      'Custom AI model training',
      'Advanced admin controls',
      'SSO integration',
      'Custom integrations',
      'Dedicated success manager',
      'SLA guarantee'
    ]
  }
]
