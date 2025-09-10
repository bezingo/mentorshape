export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here&apos;s your mentorship overview.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm font-medium text-gray-500">Active Goals</h3>
          <p className="text-2xl font-bold text-blue-600">12</p>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm font-medium text-gray-500">Completed Goals</h3>
          <p className="text-2xl font-bold text-green-600">8</p>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm font-medium text-gray-500">Mentorship Sessions</h3>
          <p className="text-2xl font-bold text-purple-600">24</p>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm font-medium text-gray-500">Progress Score</h3>
          <p className="text-2xl font-bold text-orange-600">87%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Goals</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <span className="text-sm text-gray-900">Improve public speaking skills</span>
              <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded">75% Complete</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <span className="text-sm text-gray-900">Learn React Advanced Patterns</span>
              <span className="text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded">45% Complete</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <span className="text-sm text-gray-900">Build personal brand</span>
              <span className="text-xs text-yellow-600 bg-yellow-100 px-2 py-1 rounded">20% Complete</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Sessions</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <div>
                <p className="text-sm font-medium text-gray-900">Sarah Johnson</p>
                <p className="text-xs text-gray-500">Career Development</p>
              </div>
              <span className="text-xs text-blue-600">Tomorrow 2:00 PM</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <div>
                <p className="text-sm font-medium text-gray-900">Mike Chen</p>
                <p className="text-xs text-gray-500">Technical Skills</p>
              </div>
              <span className="text-xs text-blue-600">Friday 10:00 AM</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
