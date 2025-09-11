'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  Brain, 
  LayoutDashboard, 
  Users, 
  GraduationCap,
  UserCheck,
  Search,
  Shuffle,
  Video,
  BarChart3,
  Building2,
  Share2,
  LogOut
} from 'lucide-react'
import { useAuth } from '@/providers/auth-provider'

export function EnhancedOrgSidebar() {
  const pathname = usePathname()
  const { user, signOut, loading } = useAuth()
  const [showSignOutDialog, setShowSignOutDialog] = useState(false)
  const [isSigningOut, setIsSigningOut] = useState(false)

  const handleSignOut = async () => {
    setIsSigningOut(true)
    try {
      await signOut()
    } catch (error) {
      console.error('Organization sign out failed:', error)
    } finally {
      setIsSigningOut(false)
      setShowSignOutDialog(false)
    }
  }

  const navigation = [
    {
      section: 'Overview',
      items: [
        {
          name: 'Dashboard',
          href: '/organization/dashboard',
          icon: LayoutDashboard,
          description: 'Team insights & overview'
        }
      ]
    },
    {
      section: 'Team Management',
      items: [
        {
          name: 'Users',
          href: '/organization/users',
          icon: Users,
          description: 'Manage team members'
        },
        {
          name: 'Mentors',
          href: '/organization/mentors',
          icon: UserCheck,
          description: 'Internal mentors'
        },
        {
          name: 'Mentees',
          href: '/organization/mentees',
          icon: GraduationCap,
          description: 'Team members seeking mentorship'
        }
      ]
    },
    {
      section: 'Mentorship',
      items: [
        {
          name: 'Explore',
          href: '/organization/explore',
          icon: Search,
          description: 'Find external mentors'
        },
        {
          name: 'Match Making',
          href: '/organization/matching',
          icon: Shuffle,
          description: 'AI-powered mentor matching'
        },
        {
          name: 'Collaborations',
          href: '/organization/collaborations',
          icon: Users,
          description: 'Active mentorships'
        },
        {
          name: 'Focuses',
          href: '/organization/sessions',
          icon: Video,
          description: 'Focus sessions'
        }
      ]
    },
    {
      section: 'Insights & Settings',
      items: [
        {
          name: 'Analytics',
          href: '/organization/analytics',
          icon: BarChart3,
          description: 'Team performance metrics'
        },
        {
          name: 'Organization',
          href: '/organization/settings',
          icon: Building2,
          description: 'Company settings'
        },
        {
          name: 'Sharable',
          href: '/organization/sharable',
          icon: Share2,
          description: 'Public organization profile'
        }
      ]
    }
  ]

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <Link href="/organization/dashboard" className="flex items-center gap-2">
          <div className="p-2 bg-blue-600 rounded-lg">
            <Brain className="h-6 w-6 text-white" />
          </div>
          <div>
            <span className="text-xl font-bold text-gray-900">Mentorshape</span>
            <p className="text-xs text-gray-500">Organization Admin</p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <div className="space-y-6">
          {navigation.map((section) => (
            <div key={section.section}>
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                {section.section}
              </h3>
              <ul className="space-y-1">
                {section.items.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <li key={item.name}>
                      <Link
                        href={item.href}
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
            </div>
          ))}
        </div>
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
                <Building2 className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Sign Out of Organization
              </h3>
              <p className="text-gray-600 text-sm">
                Are you sure you want to sign out? You'll need to authenticate again to access your organization dashboard.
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
