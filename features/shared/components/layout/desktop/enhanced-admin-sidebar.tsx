'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  Brain, 
  LayoutDashboard, 
  Users, 
  Building2,
  Target,
  Video,
  CreditCard,
  BarChart3,
  DollarSign,
  Share2,
  Mail,
  Bell,
  MessageCircle,
  Shuffle,
  Puzzle,
  Settings,
  UserCheck,
  GraduationCap,
  Crown
} from 'lucide-react'

export function EnhancedAdminSidebar() {
  const pathname = usePathname()

  const navigation = [
    {
      section: 'Overview',
      items: [
        {
          name: 'Dashboard',
          href: '/admin/dashboard',
          icon: LayoutDashboard,
          description: 'Platform overview & metrics'
        }
      ]
    },
    {
      section: 'User Management',
      items: [
        {
          name: 'Users',
          href: '/admin/users',
          icon: Users,
          description: 'Mentors, Mentees, Both, Org Admins'
        },
        {
          name: 'Organizations',
          href: '/admin/organizations',
          icon: Building2,
          description: 'Company accounts & management'
        }
      ]
    },
    {
      section: 'Platform Content',
      items: [
        {
          name: 'Goals',
          href: '/admin/goals',
          icon: Target,
          description: 'User goals & progress'
        },
        {
          name: 'Collaborations',
          href: '/admin/collaborations',
          icon: Users,
          description: 'Mentorship relationships'
        },
        {
          name: 'Focuses',
          href: '/admin/focuses',
          icon: Video,
          description: 'Focus sessions & recordings'
        },
        {
          name: 'Sharables',
          href: '/admin/sharables',
          icon: Share2,
          description: 'Public profiles & content'
        }
      ]
    },
    {
      section: 'Business Operations',
      items: [
        {
          name: 'Subscriptions',
          href: '/admin/subscriptions',
          icon: CreditCard,
          description: 'Plans & billing management'
        },
        {
          name: 'Payments',
          href: '/admin/payments',
          icon: DollarSign,
          description: 'Transactions & payouts'
        },
        {
          name: 'Analytics',
          href: '/admin/analytics',
          icon: BarChart3,
          description: 'Platform performance'
        }
      ]
    },
    {
      section: 'Communication',
      items: [
        {
          name: 'Emails',
          href: '/admin/emails',
          icon: Mail,
          description: 'Email campaigns & templates'
        },
        {
          name: 'Notifications',
          href: '/admin/notifications',
          icon: Bell,
          description: 'Push & in-app notifications'
        },
        {
          name: 'Messaging',
          href: '/admin/messaging',
          icon: MessageCircle,
          description: 'Platform messaging system'
        }
      ]
    },
    {
      section: 'Platform Tools',
      items: [
        {
          name: 'Match Making',
          href: '/admin/matching',
          icon: Shuffle,
          description: 'AI matching algorithms'
        },
        {
          name: 'Integrations',
          href: '/admin/integrations',
          icon: Puzzle,
          description: 'Third-party integrations'
        },
        {
          name: 'Settings',
          href: '/admin/settings',
          icon: Settings,
          description: 'Platform configuration'
        }
      ]
    }
  ]

  return (
    <div className="w-64 bg-gray-900 text-white flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-800">
        <Link href="/admin/dashboard" className="flex items-center gap-2">
          <div className="p-2 bg-red-600 rounded-lg">
            <Brain className="h-6 w-6 text-white" />
          </div>
          <div>
            <span className="text-xl font-bold">Mentorshape</span>
            <div className="flex items-center gap-1">
              <Crown className="h-3 w-3 text-yellow-400" />
              <p className="text-xs text-gray-400">Platform Admin</p>
            </div>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <div className="space-y-6">
          {navigation.map((section) => (
            <div key={section.section}>
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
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
                            ? 'bg-red-600 text-white'
                            : 'text-gray-300 hover:text-white hover:bg-gray-800'
                        }`}
                      >
                        <item.icon className="h-5 w-5 flex-shrink-0" />
                        <div className="flex-1">
                          <span className="font-medium">{item.name}</span>
                          <p className="text-xs text-gray-400 group-hover:text-gray-200">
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
      <div className="p-4 border-t border-gray-800">
        <div className="text-xs text-gray-400 mb-3">
          <p>Platform Admin v1.0</p>
          <p className="text-gray-500">Secure Access Portal</p>
        </div>
      </div>
    </div>
  )
}
