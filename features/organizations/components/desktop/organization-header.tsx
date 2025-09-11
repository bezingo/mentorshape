'use client'

import Link from 'next/link'
import { Bell, Search, Plus, User, LogOut, Building2 } from 'lucide-react'
import { useAuth } from '@/providers/auth-provider'

export function OrganizationHeader() {
  const { user, signOut, loading } = useAuth()
  
  const handleSignOut = async () => {
    if (confirm('Are you sure you want to sign out of your organization?')) {
      try {
        await signOut()
      } catch (error) {
        console.error('Organization sign out failed:', error)
      }
    }
  }

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Search */}
        <div className="flex items-center flex-1 max-w-md">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search team members, goals..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-4">
          {/* Quick Actions */}
          <Link
            href="/organization/team/invite"
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span className="text-sm font-medium">Invite Team</span>
          </Link>

          {/* Notifications */}
          <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors relative">
            <Bell className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
          </button>

          {/* User Menu */}
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">
                {user?.user_metadata?.full_name || user?.email}
              </p>
              <p className="text-xs text-gray-500 flex items-center gap-1">
                <Building2 className="h-3 w-3" />
                Organization Admin
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Link href="/organization/settings">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                  <User className="h-4 w-4 text-white" />
                </div>
              </Link>
              <button
                onClick={handleSignOut}
                disabled={loading}
                className="p-1 text-gray-400 hover:text-red-600 transition-colors disabled:opacity-50"
                title="Sign out"
              >
                {loading ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-600"></div>
                ) : (
                  <LogOut className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
