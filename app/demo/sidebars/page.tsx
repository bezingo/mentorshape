'use client'

import { useState } from 'react'
import { EnhancedUserSidebar } from '@/features/shared/components/layout/desktop/enhanced-user-sidebar'
import { EnhancedOrgSidebar } from '@/features/shared/components/layout/desktop/enhanced-org-sidebar'
import { EnhancedAdminSidebar } from '@/features/shared/components/layout/desktop/enhanced-admin-sidebar'
import { EnhancedTopbar } from '@/features/shared/components/layout/desktop/enhanced-topbar'

export default function SidebarDemoPage() {
  const [activeDemo, setActiveDemo] = useState<'user' | 'org' | 'admin'>('user')

  const renderSidebar = () => {
    switch (activeDemo) {
      case 'user':
        return <EnhancedUserSidebar />
      case 'org':
        return <EnhancedOrgSidebar />
      case 'admin':
        return <EnhancedAdminSidebar />
      default:
        return <EnhancedUserSidebar />
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Demo Controls */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Enhanced Sidebar Demo</h1>
          <div className="flex gap-4">
            <button
              onClick={() => setActiveDemo('user')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeDemo === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              User Sidebar (Mentor/Mentee)
            </button>
            <button
              onClick={() => setActiveDemo('org')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeDemo === 'org'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Organization Admin Sidebar
            </button>
            <button
              onClick={() => setActiveDemo('admin')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeDemo === 'admin'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Platform Admin Sidebar
            </button>
          </div>
        </div>
      </div>

      {/* Sidebar Demo */}
      <div className="flex h-screen">
        {renderSidebar()}
        
        <div className="flex-1 flex flex-col">
          <EnhancedTopbar userRole={activeDemo === 'admin' ? 'admin' : activeDemo === 'org' ? 'org_admin' : 'user'} />
          
          <div className="flex-1 p-8">
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-xl shadow-sm p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  {activeDemo === 'user' ? 'User Dashboard' :
                   activeDemo === 'org' ? 'Organization Dashboard' :
                   'Platform Admin Dashboard'}
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="bg-blue-50 p-6 rounded-lg">
                    <h3 className="font-semibold text-blue-900 mb-2">Enhanced Navigation</h3>
                    <p className="text-sm text-blue-700">
                      {activeDemo === 'user' ? 'Mentor/Mentee toggle for users with both roles' :
                       activeDemo === 'org' ? 'Organized sections for team management' :
                       'Comprehensive admin controls with logical grouping'}
                    </p>
                  </div>
                  
                  <div className="bg-green-50 p-6 rounded-lg">
                    <h3 className="font-semibold text-green-900 mb-2">Improved UX</h3>
                    <p className="text-sm text-green-700">
                      Descriptions for each menu item, better visual hierarchy, and intuitive grouping
                    </p>
                  </div>
                  
                  <div className="bg-purple-50 p-6 rounded-lg">
                    <h3 className="font-semibold text-purple-900 mb-2">Consistent Design</h3>
                    <p className="text-sm text-purple-700">
                      Unified topbar across all dashboards with role-specific features
                    </p>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-gray-50 rounded-lg">
                  <h3 className="font-semibold text-gray-900 mb-4">Features Showcase</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">User Features:</h4>
                      <ul className="space-y-1 text-gray-600">
                        <li>• Mentor/Mentee view toggle</li>
                        <li>• Role-specific menu items</li>
                        <li>• Earnings for mentors only</li>
                        <li>• Goals for mentees only</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Organization Features:</h4>
                      <ul className="space-y-1 text-gray-600">
                        <li>• Team management focus</li>
                        <li>• Mentor/Mentee separation</li>
                        <li>• AI matching tools</li>
                        <li>• Analytics & insights</li>
                      </ul>
                    </div>
                    <div className="md:col-span-2">
                      <h4 className="font-medium text-gray-900 mb-2">Admin Features:</h4>
                      <ul className="space-y-1 text-gray-600">
                        <li>• Comprehensive platform controls • Business operations management</li>
                        <li>• Communication tools • Advanced integrations</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
