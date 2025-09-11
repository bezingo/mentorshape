import Link from 'next/link'

export default function OrganizationDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Organization Dashboard</h1>
        <p className="text-gray-600">Manage your team&apos;s mentorship and growth.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm font-medium text-gray-500">Team Members</h3>
          <p className="text-2xl font-bold text-blue-600">24</p>
          <p className="text-xs text-gray-500 mt-1">+3 this month</p>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm font-medium text-gray-500">Active Goals</h3>
          <p className="text-2xl font-bold text-green-600">156</p>
          <p className="text-xs text-gray-500 mt-1">87% completion rate</p>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm font-medium text-gray-500">Mentorship Sessions</h3>
          <p className="text-2xl font-bold text-purple-600">89</p>
          <p className="text-xs text-gray-500 mt-1">This month</p>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm font-medium text-gray-500">Engagement Score</h3>
          <p className="text-2xl font-bold text-orange-600">92%</p>
          <p className="text-xs text-gray-500 mt-1">Above average</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Team Activity</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <div>
                <p className="text-sm font-medium text-gray-900">Sarah Johnson completed goal</p>
                <p className="text-xs text-gray-500">Improve public speaking skills</p>
              </div>
              <span className="text-xs text-gray-500">2 hours ago</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <div>
                <p className="text-sm font-medium text-gray-900">New mentorship session</p>
                <p className="text-xs text-gray-500">Mike Chen & Alex Rodriguez</p>
              </div>
              <span className="text-xs text-gray-500">4 hours ago</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <div>
                <p className="text-sm font-medium text-gray-900">Team member invited</p>
                <p className="text-xs text-gray-500">jennifer@company.com</p>
              </div>
              <span className="text-xs text-gray-500">1 day ago</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Top Performers</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                  SJ
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Sarah Johnson</p>
                  <p className="text-xs text-gray-500">Product Manager</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-green-600">95%</p>
                <p className="text-xs text-gray-500">Goal completion</p>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                  MC
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Mike Chen</p>
                  <p className="text-xs text-gray-500">Senior Developer</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-green-600">88%</p>
                <p className="text-xs text-gray-500">Mentoring score</p>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                  AR
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Alex Rodriguez</p>
                  <p className="text-xs text-gray-500">UX Designer</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-green-600">92%</p>
                <p className="text-xs text-gray-500">Engagement</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Goal Categories Overview</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">45</div>
              <div className="text-xs text-gray-600">Career Development</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">32</div>
              <div className="text-xs text-gray-600">Technical Skills</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">28</div>
              <div className="text-xs text-gray-600">Leadership</div>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">21</div>
              <div className="text-xs text-gray-600">Personal Growth</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link
              href="/organization/team/invite"
              className="block w-full p-3 text-left bg-blue-50 hover:bg-blue-100 rounded text-blue-700 transition-colors"
            >
              Invite Team Members
            </Link>
            <Link
              href="/organization/analytics"
              className="block w-full p-3 text-left bg-green-50 hover:bg-green-100 rounded text-green-700 transition-colors"
            >
              View Detailed Analytics
            </Link>
            <Link
              href="/organization/billing"
              className="block w-full p-3 text-left bg-purple-50 hover:bg-purple-100 rounded text-purple-700 transition-colors"
            >
              Manage Billing
            </Link>
            <Link
              href="/organization/settings"
              className="block w-full p-3 text-left bg-gray-50 hover:bg-gray-100 rounded text-gray-700 transition-colors"
            >
              Organization Settings
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
