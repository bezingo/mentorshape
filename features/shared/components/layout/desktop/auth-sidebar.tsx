'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  Brain, 
  LayoutDashboard, 
  Target, 
  Users, 
  Video, 
  MessageCircle,
  User,
  Building2
} from 'lucide-react'
import { useAuth } from '@/providers/auth-provider'

export function AuthSidebar() {
  const pathname = usePathname()
  const { user } = useAuth()
  
  // Get user type from user metadata or profile
  const userType = user?.user_metadata?.user_type || 'mentee'

  const navigation = [
    {
      name: 'Dashboard',
      href: '/dashboard',
      icon: LayoutDashboard,
    },
    {
      name: 'Goals',
      href: '/goals',
      icon: Target,
    },
    {
      name: 'Mentorship',
      href: '/collaborations',
      icon: Users,
    },
    {
      name: 'Sessions',
      href: '/sessions',
      icon: Video,
    },
    {
      name: 'Messages',
      href: '/messages',
      icon: MessageCircle,
    },
    {
      name: 'Profile',
      href: '/profile',
      icon: User,
    },
  ]

  // Add organization link if user is org_admin
  if (userType === 'org_admin') {
    navigation.push({
      name: 'Organization',
      href: '/organization',
      icon: Building2,
    })
  }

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
            <p className="text-xs text-gray-500 capitalize">{userType}</p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                      : 'text-gray-700 hover:text-blue-700 hover:bg-gray-50'
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        <div className="text-xs text-gray-500">
          <p>Need help?</p>
          <Link href="/support" className="text-blue-600 hover:text-blue-700">
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  )
}
