export interface AdminLoginCredentials {
  email: string
  password?: string
  adminToken?: string
  twoFactorCode?: string
}

export interface AdminSession {
  id: string
  email: string
  role: 'admin'
  permissions: AdminPermission[]
  lastLogin: string
  ipAddress: string
  userAgent: string
}

export interface AdminPermission {
  resource: string
  actions: string[]
}

export interface PlatformStats {
  totalUsers: number
  totalOrganizations: number
  totalGoals: number
  totalSessions: number
  monthlyGrowth: {
    users: number
    organizations: number
    revenue: number
  }
  systemHealth: {
    uptime: number
    responseTime: number
    errorRate: number
  }
}

export interface SystemAlert {
  id: string
  type: 'error' | 'warning' | 'info'
  title: string
  message: string
  timestamp: string
  resolved: boolean
}

// Admin-only constants
export const ADMIN_PERMISSIONS = {
  USERS: ['read', 'write', 'delete', 'ban'],
  ORGANIZATIONS: ['read', 'write', 'delete', 'suspend'],
  BILLING: ['read', 'write', 'refund'],
  SYSTEM: ['read', 'write', 'maintenance'],
  ANALYTICS: ['read', 'export'],
  CONTENT: ['read', 'write', 'moderate'],
} as const

export const ADMIN_ROLES = {
  SUPER_ADMIN: 'super_admin',
  CONTENT_MODERATOR: 'content_moderator', 
  BILLING_ADMIN: 'billing_admin',
  SUPPORT_ADMIN: 'support_admin',
} as const
