'use client'

import { Edit, Share2, MapPin, Star, Briefcase, GraduationCap } from 'lucide-react'
import type { User } from '@supabase/supabase-js'

interface ProfileHeaderProps {
  profile: {
    id: string
    full_name: string | null
    avatar_url: string | null
    role: string
    user_type: string | null
    city: string | null
    country: string | null
  }
  user: User | null
  latestCareer?: {
    job_title: string
    company_name: string
    is_current: boolean
  } | null
  latestEducation?: {
    qualification: string
    school_university: string
    is_current: boolean
  } | null
}

export function ProfileHeader({ profile, user, latestCareer, latestEducation }: ProfileHeaderProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-8">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Avatar and Basic Info */}
        <div className="flex flex-col items-center md:items-start">
          <div className="relative">
            <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center overflow-hidden">
              {(profile.avatar_url || user?.user_metadata?.avatar_url || user?.user_metadata?.picture) ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img 
                  src={profile.avatar_url || user?.user_metadata?.avatar_url || user?.user_metadata?.picture} 
                  alt={profile.full_name || user?.user_metadata?.full_name || 'Profile'} 
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-2xl font-bold text-white">
                  {(profile.full_name || user?.user_metadata?.full_name || user?.user_metadata?.name)?.charAt(0) || user?.email?.charAt(0) || 'U'}
                </span>
              )}
            </div>
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white"></div>
          </div>
        </div>

        {/* Profile Details */}
        <div className="flex-1">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {profile.full_name || user?.user_metadata?.full_name || user?.user_metadata?.name || 'User Profile'}
              </h1>
              <div className="space-y-2">
                {latestCareer && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <Briefcase className="h-4 w-4" />
                    <span className="text-sm">
                      {latestCareer.job_title} at {latestCareer.company_name}
                    </span>
                  </div>
                )}
                {latestEducation && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <GraduationCap className="h-4 w-4" />
                    <span className="text-sm">
                      {latestEducation.qualification} - {latestEducation.school_university}
                    </span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-gray-600">
                  <span className="text-sm capitalize font-medium">
                    {profile.role === 'user' ? profile.user_type || 'User' : profile.role}
                  </span>
                </div>
                {(profile.city || profile.country) && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="h-4 w-4" />
                    <span className="text-sm">
                      {[profile.city, profile.country].filter(Boolean).join(', ')}
                    </span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-gray-600">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm">4.9 Rating</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 mt-4 md:mt-0">
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Edit className="h-4 w-4" />
                Edit Profile
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                <Share2 className="h-4 w-4" />
                Share My Page
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
