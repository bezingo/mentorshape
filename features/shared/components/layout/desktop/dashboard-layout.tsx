'use client'

import { ReactNode } from 'react'
import { useAuth } from '@/providers/auth-provider'
import { EnhancedUserSidebar } from './enhanced-user-sidebar'
import { EnhancedOrgSidebar } from './enhanced-org-sidebar'
import { EnhancedAdminSidebar } from './enhanced-admin-sidebar'
import { EnhancedTopbar } from './enhanced-topbar'

interface DashboardLayoutProps {
  children: ReactNode
  userRole?: 'user' | 'org_admin' | 'admin'
}

export function DashboardLayout({ children, userRole }: DashboardLayoutProps) {
  const { user } = useAuth()
  
  // Auto-detect role if not provided
  const detectedRole = userRole || (
    user?.user_metadata?.role === 'admin' ? 'admin' :
    user?.user_metadata?.user_type === 'org_admin' ? 'org_admin' :
    'user'
  )

  const renderSidebar = () => {
    switch (detectedRole) {
      case 'admin':
        return <EnhancedAdminSidebar />
      case 'org_admin':
        return <EnhancedOrgSidebar />
      default:
        return <EnhancedUserSidebar />
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      {renderSidebar()}
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <EnhancedTopbar userRole={detectedRole} />
        
        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
