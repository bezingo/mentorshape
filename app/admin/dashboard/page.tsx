'use client'

import { useEffect, useState } from 'react'
import { AlertTriangle, TrendingUp, Activity, DollarSign } from 'lucide-react'

interface PlatformStats {
  totalUsers: number
  totalOrganizations: number
  totalGoals: number
  totalSessions: number
  monthlyRevenue: number
  systemHealth: {
    uptime: number
    responseTime: number
    errorRate: number
  }
  alerts: Array<{
    id: string
    type: 'error' | 'warning' | 'info'
    message: string
    timestamp: string
  }>
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<PlatformStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // TODO: Fetch real platform stats from API
    const mockStats: PlatformStats = {
      totalUsers: 1247,
      totalOrganizations: 89,
      totalGoals: 3456,
      totalSessions: 892,
      monthlyRevenue: 45670,
      systemHealth: {
        uptime: 99.9,
        responseTime: 120,
        errorRate: 0.02
      },
      alerts: [
        {
          id: '1',
          type: 'warning',
          message: 'High memory usage on server cluster',
          timestamp: '2 minutes ago'
        },
        {
          id: '2', 
          type: 'info',
          message: 'Database backup completed successfully',
          timestamp: '1 hour ago'
        }
      ]
    }
    
    setTimeout(() => {
      setStats(mockStats)
      setLoading(false)
    }, 1000)
  }, [])

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white rounded-lg shadow p-6 animate-pulse">
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-8 bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Platform Administration</h1>
          <p className="text-gray-600">Monitor and manage the Mentorshape platform.</p>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span className="text-gray-600">System Operational</span>
        </div>
      </div>

      {/* System Alerts */}
      {stats?.alerts && stats.alerts.length > 0 && (
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-orange-500" />
            System Alerts
          </h2>
          <div className="space-y-3">
            {stats.alerts.map((alert) => (
              <div key={alert.id} className={`p-3 rounded-lg border-l-4 ${
                alert.type === 'error' ? 'bg-red-50 border-red-400' :
                alert.type === 'warning' ? 'bg-yellow-50 border-yellow-400' :
                'bg-blue-50 border-blue-400'
              }`}>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-900">{alert.message}</p>
                  <span className="text-xs text-gray-500">{alert.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Platform Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-500">Total Users</h3>
              <p className="text-2xl font-bold text-blue-600">{stats?.totalUsers.toLocaleString()}</p>
            </div>
            <TrendingUp className="h-8 w-8 text-blue-600" />
          </div>
          <p className="text-xs text-green-600 mt-2">+12% from last month</p>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-500">Organizations</h3>
              <p className="text-2xl font-bold text-green-600">{stats?.totalOrganizations}</p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-600" />
          </div>
          <p className="text-xs text-green-600 mt-2">+8% from last month</p>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-500">Active Goals</h3>
              <p className="text-2xl font-bold text-purple-600">{stats?.totalGoals.toLocaleString()}</p>
            </div>
            <TrendingUp className="h-8 w-8 text-purple-600" />
          </div>
          <p className="text-xs text-green-600 mt-2">+15% from last month</p>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-500">Sessions</h3>
              <p className="text-2xl font-bold text-orange-600">{stats?.totalSessions}</p>
            </div>
            <Activity className="h-8 w-8 text-orange-600" />
          </div>
          <p className="text-xs text-green-600 mt-2">+22% from last month</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-500">Monthly Revenue</h3>
              <p className="text-2xl font-bold text-emerald-600">${stats?.monthlyRevenue.toLocaleString()}</p>
            </div>
            <DollarSign className="h-8 w-8 text-emerald-600" />
          </div>
          <p className="text-xs text-green-600 mt-2">+18% from last month</p>
        </div>
      </div>

      {/* System Health */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">System Health</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Uptime</span>
              <span className="text-sm text-green-600">{stats?.systemHealth.uptime}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-green-600 h-2 rounded-full" 
                style={{ width: `${stats?.systemHealth.uptime}%` }}
              ></div>
            </div>
          </div>
          
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Response Time</span>
              <span className="text-sm text-blue-600">{stats?.systemHealth.responseTime}ms</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: '85%' }}></div>
            </div>
          </div>
          
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Error Rate</span>
              <span className="text-sm text-purple-600">{stats?.systemHealth.errorRate}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-purple-600 h-2 rounded-full" style={{ width: '2%' }}></div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Admin Actions</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <span className="text-sm text-gray-900">Database migration executed</span>
              <span className="text-xs text-gray-500">2 minutes ago</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <span className="text-sm text-gray-900">User account suspended</span>
              <span className="text-xs text-gray-500">15 minutes ago</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <span className="text-sm text-gray-900">Organization plan upgraded</span>
              <span className="text-xs text-gray-500">1 hour ago</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Critical Actions</h2>
          <div className="space-y-3">
            <button className="w-full p-3 text-left bg-red-50 hover:bg-red-100 rounded text-red-700 transition-colors border border-red-200">
              🚨 Emergency System Maintenance
            </button>
            <button className="w-full p-3 text-left bg-orange-50 hover:bg-orange-100 rounded text-orange-700 transition-colors border border-orange-200">
              ⚡ Run Database Migration
            </button>
            <button className="w-full p-3 text-left bg-blue-50 hover:bg-blue-100 rounded text-blue-700 transition-colors border border-blue-200">
              📊 Generate Platform Report
            </button>
            <button className="w-full p-3 text-left bg-purple-50 hover:bg-purple-100 rounded text-purple-700 transition-colors border border-purple-200">
              🔧 System Configuration
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
