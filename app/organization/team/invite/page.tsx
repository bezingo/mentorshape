'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { UserPlus, Mail, Users, Shield, User } from 'lucide-react'
import { 
  teamInvitationSchema, 
  type TeamInvitationFormData 
} from '@/features/organizations/validations/org-schemas'

export default function TeamInvitePage() {
  const [invitesSent, setInvitesSent] = useState<string[]>([])
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<TeamInvitationFormData>({
    resolver: zodResolver(teamInvitationSchema),
    defaultValues: {
      role: 'member'
    }
  })

  const onSubmit = async (data: TeamInvitationFormData) => {
    try {
      const response = await fetch('/api/features/organizations/invite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to send invitation')
      }

      // Add to sent invites list
      setInvitesSent(prev => [...prev, data.email])
      reset() // Clear form

    } catch (error) {
      console.error('Invitation error:', error)
    }
  }

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin': return Shield
      case 'manager': return Users
      default: return User
    }
  }

  const getRoleDescription = (role: string) => {
    switch (role) {
      case 'admin': return 'Full access to organization settings and billing'
      case 'manager': return 'Can manage team members and view analytics'
      default: return 'Can participate in mentorship and set goals'
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Invite Team Members</h1>
        <p className="text-gray-600">Add team members to your organization and assign roles.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Invitation Form */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-6">
            <UserPlus className="h-6 w-6 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-900">Send Invitation</h2>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address *
              </label>
              <input
                {...register('email')}
                type="email"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="colleague@company.com"
              />
              {errors.email && (
                <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Role *
              </label>
              <select
                {...register('role')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="member">Member</option>
                <option value="manager">Manager</option>
                <option value="admin">Admin</option>
              </select>
              {errors.role && (
                <p className="text-red-600 text-sm mt-1">{errors.role.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Personal Message (Optional)
              </label>
              <textarea
                {...register('personalMessage')}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Add a personal message to the invitation..."
              />
              {errors.personalMessage && (
                <p className="text-red-600 text-sm mt-1">{errors.personalMessage.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  Sending Invitation...
                </>
              ) : (
                <>
                  <Mail className="h-4 w-4" />
                  Send Invitation
                </>
              )}
            </button>
          </form>

          {/* Recent Invites */}
          {invitesSent.length > 0 && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <h3 className="text-sm font-medium text-gray-900 mb-3">Recently Sent</h3>
              <div className="space-y-2">
                {invitesSent.map((email, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-green-600">
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Invitation sent to {email}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Role Information */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Role Permissions</h2>
          
          <div className="space-y-4">
            {(['admin', 'manager', 'member'] as const).map((role) => {
              const Icon = getRoleIcon(role)
              return (
                <div key={role} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg ${
                      role === 'admin' ? 'bg-red-100' :
                      role === 'manager' ? 'bg-blue-100' : 'bg-green-100'
                    }`}>
                      <Icon className={`h-4 w-4 ${
                        role === 'admin' ? 'text-red-600' :
                        role === 'manager' ? 'text-blue-600' : 'text-green-600'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-semibold text-gray-900 capitalize">{role}</h3>
                      <p className="text-xs text-gray-600 mt-1">
                        {getRoleDescription(role)}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h3 className="text-sm font-semibold text-blue-900 mb-2">💡 Pro Tip</h3>
            <p className="text-xs text-blue-800">
              Start with &quot;member&quot; role for new team members. You can always upgrade their permissions later in team settings.
            </p>
          </div>
        </div>
      </div>

      {/* Pending Invitations */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Pending Invitations</h2>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                <Mail className="h-4 w-4 text-gray-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">sarah.johnson@company.com</p>
                <p className="text-xs text-gray-500">Invited 2 days ago • Manager role</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">Pending</span>
              <button className="text-xs text-blue-600 hover:text-blue-700">Resend</button>
            </div>
          </div>
          
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                <Mail className="h-4 w-4 text-gray-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">mike.chen@company.com</p>
                <p className="text-xs text-gray-500">Invited 1 week ago • Member role</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">Pending</span>
              <button className="text-xs text-blue-600 hover:text-blue-700">Resend</button>
            </div>
          </div>
        </div>
        
        <div className="mt-4 text-center">
          <p className="text-xs text-gray-500">
            Invitations expire after 7 days. You can resend expired invitations anytime.
          </p>
        </div>
      </div>
    </div>
  )
}
