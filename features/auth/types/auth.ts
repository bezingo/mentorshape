import { User, Session } from '@supabase/supabase-js'

export interface AuthUser extends User {
  profile?: UserProfile
}

export interface UserProfile {
  id: string
  email: string
  full_name?: string
  avatar_url?: string
  role: 'user' | 'admin'  // Database enum: admin, user
  user_type?: 'mentor' | 'mentee' | 'both' | 'org_admin'  // Database enum + org_admin
  organization_id?: string
  is_active: boolean
  linkedin_url?: string
  phone?: string
  created_at: string
  updated_at: string
}

export interface AuthSession extends Session {
  user: AuthUser
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface SignupCredentials {
  email: string
  password: string
  fullName: string
}

export interface OAuthProvider {
  provider: 'google' | 'linkedin'
  redirectTo?: string
}

export interface AuthState {
  user: AuthUser | null
  session: AuthSession | null
  loading: boolean
  error: string | null
}

export interface AuthActions {
  signIn: (credentials: LoginCredentials) => Promise<void>
  signUp: (credentials: SignupCredentials) => Promise<void>
  signInWithOAuth: (options: OAuthProvider) => Promise<void>
  signInWithMagicLink: (email: string) => Promise<void>
  signOut: () => Promise<void>
  resetPassword: (email: string) => Promise<void>
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>
}

// New interfaces for our auth flows
export interface RoleSelectionData {
  userType: 'mentor' | 'mentee' | 'both'
  wantsToEarnMoney?: boolean  // For mentors
}

export interface OrganizationSignupData {
  companyName: string
  companySize: string
  industry: string
  adminEmail: string
  adminName: string
  planType: 'starter' | 'professional' | 'enterprise'
}

export interface AdminLoginCredentials {
  email: string
  token?: string  // For admin token-based auth
}

export interface LinkedInProfileData {
  firstName: string
  lastName: string
  headline: string
  summary: string
  positions: Array<{
    title: string
    companyName: string
    startDate: string
    endDate?: string
    isCurrent: boolean
  }>
  skills: string[]
  profilePicture?: string
}

export interface OnboardingData {
  personalInfo: {
    fullName: string
    dateOfBirth?: string
    gender?: string
    city?: string
    country?: string
    phone?: string
  }
  professionalInfo: {
    linkedinUrl?: string
    currentJobTitle?: string
    currentCompany?: string
    yearsOfExperience?: number
    hourlyRate?: number  // For mentors
    freeHoursPerMonth?: number  // For mentors
  }
  mentorshipInfo: {
    specializations?: string[]
    interestedIn?: string[]
    languages?: string[]
    bio?: string
  }
}
