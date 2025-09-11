'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  Bell, 
  MessageCircle, 
  User, 
  Settings,
  CreditCard,
  LogOut,
  Shield,
  AlertTriangle,
  ChevronDown
} from 'lucide-react'
import { useAuth } from '@/providers/auth-provider'

interface EnhancedTopbarProps {
  userRole: 'user' | 'org_admin' | 'admin'
}

export function EnhancedTopbar({ userRole }: EnhancedTopbarProps) {
  const { user, signOut, loading } = useAuth()
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [showSignOutDialog, setShowSignOutDialog] = useState(false)
  const [isSigningOut, setIsSigningOut] = useState(false)
  const [canSignOut, setCanSignOut] = useState(false)
  const [countdown, setCountdown] = useState(4)

  // Start 4-second security timer when dialog opens (for admin only)
  useEffect(() => {
    if (showSignOutDialog && userRole === 'admin') {
      setCanSignOut(false)
      setCountdown(4)
      
      const countdownInterval = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            setCanSignOut(true)
            clearInterval(countdownInterval)
            return 0
          }
          return prev - 1
        })
      }, 1000)
      
      return () => clearInterval(countdownInterval)
    } else if (showSignOutDialog) {
      setCanSignOut(true) // No delay for regular users
    }
  }, [showSignOutDialog, userRole])

  const handleSignOut = async () => {
    setIsSigningOut(true)
    try {
      await signOut()
    } catch (error) {
      console.error('Sign out failed:', error)
    } finally {
      setIsSigningOut(false)
      setShowSignOutDialog(false)
    }
  }

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = () => setShowUserMenu(false)
    if (showUserMenu) {
      document.addEventListener('click', handleClickOutside)
      return () => document.removeEventListener('click', handleClickOutside)
    }
  }, [showUserMenu])

  const getRoleDisplayName = () => {
    switch (userRole) {
      case 'admin': return 'Platform Admin'
      case 'org_admin': return 'Organization Admin'
      default: return user?.user_metadata?.user_type || 'User'
    }
  }

  const getAccountSettingsHref = () => {
    switch (userRole) {
      case 'admin': return '/admin/settings'
      case 'org_admin': return '/organization/settings'
      default: return '/profile/settings'
    }
  }

  return (
    <>
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Left side - can be customized per page */}
          <div className="flex items-center flex-1">
            {/* This space can be used for page-specific content like search, breadcrumbs, etc. */}
          </div>

          {/* Right side - consistent across all dashboards */}
          <div className="flex items-center gap-4">
            {/* Notifications */}
            <button className="relative p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
              <Bell className="h-5 w-5" />
              {/* Notification badge */}
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs"></span>
            </button>

            {/* Messages */}
            <button className="relative p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
              <MessageCircle className="h-5 w-5" />
              {/* Message badge */}
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full text-xs"></span>
            </button>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setShowUserMenu(!showUserMenu)
                }}
                className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">
                    {user?.user_metadata?.full_name || user?.user_metadata?.name || user?.email}
                  </p>
                  <p className="text-xs text-gray-500">{getRoleDisplayName()}</p>
                </div>
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  {user?.user_metadata?.avatar_url ? (
                    <img 
                      src={user.user_metadata.avatar_url} 
                      alt="Avatar" 
                      className="w-8 h-8 rounded-full"
                    />
                  ) : (
                    <User className="h-4 w-4 text-white" />
                  )}
                </div>
                <ChevronDown className="h-4 w-4 text-gray-400" />
              </button>

              {/* User Dropdown Menu */}
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                  <div className="px-4 py-3 border-b border-gray-100">
                    <p className="text-sm font-medium text-gray-900">
                      {user?.user_metadata?.full_name || user?.user_metadata?.name || 'User'}
                    </p>
                    <p className="text-xs text-gray-500">{user?.email}</p>
                    <p className="text-xs text-blue-600">{getRoleDisplayName()}</p>
                  </div>
                  
                  <div className="py-2">
                    <Link
                      href="/profile"
                      className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      <User className="h-4 w-4" />
                      Profile
                    </Link>
                    <Link
                      href={getAccountSettingsHref()}
                      className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      <Settings className="h-4 w-4" />
                      Account Settings
                    </Link>
                    {userRole !== 'admin' && (
                      <Link
                        href="/billing"
                        className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        <CreditCard className="h-4 w-4" />
                        Billing & Subscriptions
                      </Link>
                    )}
                  </div>
                  
                  <div className="border-t border-gray-100 py-2">
                    <button
                      onClick={() => {
                        setShowUserMenu(false)
                        setShowSignOutDialog(true)
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Enhanced Sign Out Dialog */}
      {showSignOutDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 space-y-6">
            {/* Header */}
            <div className="text-center">
              <div className={`w-12 h-12 ${
                userRole === 'admin' ? 'bg-red-100' : 'bg-blue-100'
              } rounded-full flex items-center justify-center mx-auto mb-4`}>
                {userRole === 'admin' ? (
                  <Shield className="h-6 w-6 text-red-600" />
                ) : (
                  <User className="h-6 w-6 text-blue-600" />
                )}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {userRole === 'admin' ? 'Sign Out of Admin Portal' : 'Sign Out'}
              </h3>
              <p className="text-gray-600 text-sm">
                {userRole === 'admin' 
                  ? "Are you sure you want to end your admin session? You'll need to authenticate again to access admin features."
                  : "Are you sure you want to sign out? You'll need to log in again to access your account."
                }
              </p>
            </div>

            {/* Security Notice (Admin only) */}
            {userRole === 'admin' && (
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-xs text-amber-800">
                      {canSignOut 
                        ? 'You can now sign out safely.' 
                        : `For security purposes, wait ${countdown} second${countdown !== 1 ? 's' : ''} before signing out.`
                      }
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowSignOutDialog(false)}
                disabled={isSigningOut}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleSignOut}
                disabled={isSigningOut || (userRole === 'admin' && !canSignOut)}
                className={`flex-1 px-4 py-2 ${
                  userRole === 'admin' ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-blue-700'
                } text-white rounded-lg transition-colors disabled:opacity-50 flex items-center justify-center gap-2`}
              >
                {isSigningOut ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Signing Out...
                  </>
                ) : (
                  <>
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
