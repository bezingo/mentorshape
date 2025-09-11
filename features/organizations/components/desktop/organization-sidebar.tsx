'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  Brain, 
  LayoutDashboard, 
  Users, 
  CreditCard, 
  Settings,
  BarChart3,
  UserPlus,
  Shield
} from 'lucide-react'

export function OrganizationSidebar() {
  const pathname = usePathname()

  const navigation = [
    {
      name: 'Dashboard',
      href: '/organization/dashboard',
      icon: LayoutDashboard,
    },
    {
      name: 'Team Members',
      href: '/organization/team',
      icon: Users,
    },
    {
      name: 'Invite Users',
      href: '/organization/team/invite',
      icon: UserPlus,
    },
    {
      name: 'Analytics',
      href: '/organization/analytics',
      icon: BarChart3,
    },
    {
      name: 'Billing',
      href: '/organization/billing',
      icon: CreditCard,
    },
    {
      name: 'Settings',
      href: '/organization/settings',
      icon: Settings,
    },
  ]

  // Conditionally add admin panel link for super admins
  const adminNavigation = {
    name: 'Admin Panel',
    href: '/admin/dashboard',
    icon: Shield,
  }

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
            <p className="text-xs text-gray-500">Organization Portal</p>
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
          
          {/* Admin Panel Link */}
          <li className="pt-4 mt-4 border-t border-gray-200">
            <Link
              href={adminNavigation.href}
              className="flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-purple-600 hover:text-purple-700 hover:bg-purple-50"
            >
              <adminNavigation.icon className="h-5 w-5" />
              <span className="font-medium">{adminNavigation.name}</span>
              <span className="ml-auto text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded-full">
                Admin
              </span>
            </Link>
          </li>
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        <div className="text-xs text-gray-500">
          <p>Organization Portal v1.0</p>
          <Link href="/support" className="text-blue-600 hover:text-blue-700">
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  )
}