'use client'

import { ReactNode, useEffect, useState } from 'react'
import { useAuth } from '@/providers/auth-provider'
import { createClient } from '@/lib/supabase/client'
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
  const [isOrgAdmin, setIsOrgAdmin] = useState(false)
  const [roleLoading, setRoleLoading] = useState(true)
  
  // Check if user is organization admin by querying the database
  useEffect(() => {
    const checkOrgAdminStatus = async () => {
      if (!user?.id || userRole) {
        setRoleLoading(false)
        return // Skip if role is explicitly provided or no user
      }

      try {
        const supabase = createClient()
        const { data: orgUsers } = await supabase
          .from('organization_users')
          .select('role')
          .eq('user_id', user.id)
          .eq('role', 'admin')

        setIsOrgAdmin(!!orgUsers && orgUsers.length > 0)
      } catch (error) {
        console.error('Error checking org admin status:', error)
        setIsOrgAdmin(false)
      } finally {
        setRoleLoading(false)
      }
    }

    checkOrgAdminStatus()
  }, [user?.id, userRole])
  
  // Auto-detect role if not provided
  const detectedRole = userRole || (
    user?.user_metadata?.role === 'admin' ? 'admin' :
    isOrgAdmin ? 'org_admin' :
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

  // Show loading state while determining role
  if (roleLoading && !userRole) {
    return (
      <div className="flex h-screen bg-gray-50 items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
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
