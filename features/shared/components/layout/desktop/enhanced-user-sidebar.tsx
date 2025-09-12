'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  Brain, 
  LayoutDashboard, 
  Target, 
  Users, 
  Video, 
  User,
  Search,
  BarChart3,
  DollarSign,
  Share2,
  LogOut,
  GraduationCap,
  UserCheck
} from 'lucide-react'
import { useAuth } from '@/providers/auth-provider'
import { createClient } from '@/lib/supabase/client'
import { usePrefetchCareers } from '@/features/profiles/hooks/useSimpleCareer'

export function EnhancedUserSidebar() {
  const pathname = usePathname()
  const { user, signOut, loading } = useAuth()
  const [viewMode, setViewMode] = useState<'mentor' | 'mentee'>('mentee')
  const [showSignOutDialog, setShowSignOutDialog] = useState(false)
  const [isSigningOut, setIsSigningOut] = useState(false)
  const [userType, setUserType] = useState<'mentor' | 'mentee' | 'both'>('mentee')
  const canToggle = userType === 'both'
  
  // Prefetch career data for instant profile loading
  const prefetchCareers = usePrefetchCareers()
  
  // Fetch user type from database profile
  useEffect(() => {
    const fetchUserType = async () => {
      if (!user?.id) return
      
      try {
        const supabase = createClient()
        const { data: profile } = await supabase
          .from('profiles')
          .select('user_type')
          .eq('id', user.id)
          .single()
          
        if (profile?.user_type) {
          setUserType(profile.user_type)
        }
      } catch (error) {
        console.error('Error fetching user type:', error)
      }
    }
    
    fetchUserType()
  }, [user?.id])
  
  // Debug: Log user data to understand what's available
  useEffect(() => {
    console.log('Enhanced User Sidebar Debug:', {
      user: user,
      userType: userType,
      canToggle: canToggle,
      metadata: user?.user_metadata
    })
  }, [user, userType, canToggle])
  
  // Set initial view mode based on user type
  useEffect(() => {
    if (!canToggle && userType !== viewMode) {
      setViewMode(userType as 'mentor' | 'mentee')
    }
  }, [userType, viewMode, canToggle])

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

  // Mentor navigation
  const mentorNavigation = [
    {
      name: 'Dashboard',
      href: '/dashboard',
      icon: LayoutDashboard,
      description: 'Overview & insights'
    },
    {
      name: 'Collaborations',
      href: '/collaborations',
      icon: Users,
      description: 'Active mentorships'
    },
    {
      name: 'Focuses',
      href: '/sessions',
      icon: Video,
      description: 'Focus sessions'
    },
    {
      name: 'Sharable',
      href: '/sharable',
      icon: Share2,
      description: 'Public profile & links'
    },
    {
      name: 'Profile',
      href: '/profile',
      icon: User,
      description: 'Your mentor profile'
    },
    {
      name: 'Explore',
      href: '/explore',
      icon: Search,
      description: 'Find mentees'
    },
    {
      name: 'Analytics',
      href: '/analytics',
      icon: BarChart3,
      description: 'Performance metrics'
    },
    {
      name: 'Earnings',
      href: '/earnings',
      icon: DollarSign,
      description: 'Revenue & payouts'
    },
  ]

  // Mentee navigation
  const menteeNavigation = [
    {
      name: 'Dashboard',
      href: '/dashboard',
      icon: LayoutDashboard,
      description: 'Overview & progress'
    },
    {
      name: 'Goals',
      href: '/goals',
      icon: Target,
      description: 'Your learning goals'
    },
    {
      name: 'Collaborations',
      href: '/collaborations',
      icon: Users,
      description: 'Active mentorships'
    },
    {
      name: 'Focuses',
      href: '/sessions',
      icon: Video,
      description: 'Focus sessions'
    },
    {
      name: 'Profile',
      href: '/profile',
      icon: User,
      description: 'Your profile'
    },
    {
      name: 'Sharable',
      href: '/sharable',
      icon: Share2,
      description: 'Public profile & links'
    },
    {
      name: 'Explore',
      href: '/explore',
      icon: Search,
      description: 'Find mentors'
    },
    {
      name: 'Analytics',
      href: '/analytics',
      icon: BarChart3,
      description: 'Progress insights'
    },
  ]

  const currentNavigation = viewMode === 'mentor' ? mentorNavigation : menteeNavigation

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="p-2 bg-blue-600 rounded-lg">
            <Brain className="h-6 w-6 text-white" />
          </div>
          <div>
            <span className="text-xl font-bold text-gray-900">Mentorshape</span>
            <p className="text-xs text-gray-500 capitalize">
              {canToggle ? `${viewMode} view` : userType}
            </p>
          </div>
        </Link>
      </div>

      {/* Role Toggle (only for users with type 'both') */}
      {canToggle && (
        <div className="p-4 border-b border-gray-200">
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs font-medium text-gray-700 mb-2">Switch View</p>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setViewMode('mentee')}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  viewMode === 'mentee'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                }`}
              >
                <GraduationCap className="h-4 w-4" />
                Mentee
              </button>
              <button
                onClick={() => setViewMode('mentor')}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  viewMode === 'mentor'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                }`}
              >
                <UserCheck className="h-4 w-4" />
                Mentor
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {currentNavigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  onMouseEnter={() => {
                    // Prefetch data when user hovers over Profile link
                    if (item.href === '/profile') {
                      prefetchCareers()
                    }
                  }}
                  className={`group flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                      : 'text-gray-700 hover:text-blue-700 hover:bg-gray-50'
                  }`}
                >
                  <item.icon className="h-5 w-5 flex-shrink-0" />
                  <div className="flex-1">
                    <span className="font-medium">{item.name}</span>
                    <p className="text-xs text-gray-500 group-hover:text-blue-600">
                      {item.description}
                    </p>
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 space-y-3">
        <button
          onClick={() => setShowSignOutDialog(true)}
          disabled={loading}
          className="w-full flex items-center gap-2 px-3 py-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50 text-sm"
        >
          {loading ? (
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-600"></div>
          ) : (
            <>
              <LogOut className="h-4 w-4" />
              Sign Out
            </>
          )}
        </button>
        <div className="text-xs text-gray-500">
          <p>Need help?</p>
          <Link href="/support" className="text-blue-600 hover:text-blue-700">
            Contact Support
          </Link>
        </div>
      </div>

      {/* Beautiful Sign Out Dialog */}
      {showSignOutDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 space-y-6">
            {/* Header */}
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Sign Out
              </h3>
              <p className="text-gray-600 text-sm">
                Are you sure you want to sign out? You&apos;ll need to log in again to access your mentorship dashboard.
              </p>
            </div>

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
                disabled={isSigningOut}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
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
    </div>
  )
}
