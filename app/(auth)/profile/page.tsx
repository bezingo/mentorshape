'use client'

import { useEffect, useState } from 'react'
import { useAuth } from '@/providers/auth-provider'
import { createClient } from '@/lib/supabase/client'
import { ProfileHeader } from '@/features/profiles/components/profile-header'
import { CareerSection } from '@/features/profiles/components/career-section'
import { EducationSection } from '@/features/profiles/components/education-section'
import { TraitsSection } from '@/features/profiles/components/traits-section'
import { useCareersQuery } from '@/features/profiles/hooks/useSimpleCareer'
import { ProfileHeaderSkeleton, SectionSkeleton } from '@/features/shared/components/ui/skeleton'

interface ProfileData {
  id: string
  full_name: string | null
  avatar_url: string | null
  role: string
  user_type: string | null
  city: string | null
  country: string | null
  linkedin_url: string | null
  phone: string | null
  created_at: string
  career: Array<{
    id: string
    job_title: string
    company_name: string
    country: string | null
    city: string | null
    start_month: number
    start_year: number
    end_month: number | null
    end_year: number | null
    is_current: boolean
    created_at: string
  }>
  education: Array<{
    id: string
    qualification: string
    school_university: string
    country: string | null
    city: string | null
    start_month: number
    start_year: number
    end_month: number | null
    end_year: number | null
    is_current: boolean
    created_at: string
  }>
  traits: {
    languages: string[]
    hobbies: string[]
    specialize_in: string | null
    interested_in: string[]
    mentoring_categories: string[]
  } | null
}

export default function ProfilePage() {
  const { user } = useAuth()
  const [profile, setProfile] = useState<ProfileData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  
  // Use live career data from TanStack Query
  const { data: liveCareerData } = useCareersQuery()

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user?.id) return

      try {
        setLoading(true)
        const supabase = createClient()
        
        const { data, error } = await supabase
          .from('profiles')
          .select(`
            id,
            full_name,
            avatar_url,
            role,
            user_type,
            city,
            country,
            linkedin_url,
            phone,
            created_at,
            career(
              id,
              job_title,
              company_name,
              country,
              city,
              start_month,
              start_year,
              end_month,
              end_year,
              is_current
            ),
            education(
              id,
              qualification,
              school_university,
              country,
              city,
              start_month,
              start_year,
              end_month,
              end_year,
              is_current
            ),
            traits(
              languages,
              hobbies,
              specialize_in,
              interested_in,
              mentoring_categories
            )
          `)
          .eq('id', user.id)
          .single()

        if (error) {
          throw error
        }

        setProfile(data as unknown as ProfileData)
      } catch (err) {
        console.error('Error fetching profile:', err)
        setError('Failed to load profile')
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [user?.id])

  const getLatestCareer = () => {
    // Use live career data instead of static profile data
    const careerData = liveCareerData || profile?.career || []
    if (careerData.length === 0) return null
    
    // Sort careers using the same logic as the main list
    const sortedCareers = [...careerData].sort((a, b) => {
      // Current positions always come first
      if (a.is_current && !b.is_current) return -1
      if (!a.is_current && b.is_current) return 1
      
      // For current positions, sort by start date (most recent first)
      if (a.is_current && b.is_current) {
        if (a.start_year !== b.start_year) return b.start_year - a.start_year
        return b.start_month - a.start_month
      }
      
      // For non-current positions, sort by end date (most recent first)
      const aEndYear = a.end_year || a.start_year
      const bEndYear = b.end_year || b.start_year
      const aEndMonth = a.end_month || a.start_month
      const bEndMonth = b.end_month || b.start_month
      
      if (aEndYear !== bEndYear) return bEndYear - aEndYear
      return bEndMonth - aEndMonth
    })
    
    // Return the first (most relevant) career
    return sortedCareers[0]
  }

  const getLatestEducation = () => {
    if (!profile?.education || profile.education.length === 0) return null
    
    // Find current education first, then most recent
    const currentEdu = profile.education.find(e => e.is_current)
    if (currentEdu) return currentEdu
    
    // Sort by end year/month, then start year/month
    return profile.education.sort((a, b) => {
      const aEnd = a.end_year || new Date().getFullYear()
      const bEnd = b.end_year || new Date().getFullYear()
      return bEnd - aEnd
    })[0]
  }

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto space-y-8">
        <ProfileHeaderSkeleton />
        <SectionSkeleton title="Career Path" itemCount={2} />
        <SectionSkeleton title="Education Path" itemCount={2} />
        <SectionSkeleton title="Traits & Interests" itemCount={1} />
      </div>
    )
  }

  if (error || !profile) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 mb-4">{error || 'Profile not found'}</p>
        <button 
          onClick={() => window.location.reload()}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Try Again
        </button>
      </div>
    )
  }

  const latestCareer = getLatestCareer()
  const latestEducation = getLatestEducation()

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Profile Header */}
      <ProfileHeader 
        profile={profile}
        user={user}
        latestCareer={latestCareer}
        latestEducation={latestEducation}
      />

      {/* Career Path Section */}
      <CareerSection />

      {/* Education Path Section */}
      <EducationSection education={profile?.education} />

      {/* Traits & Interests Section */}
      <TraitsSection traits={profile?.traits} />
    </div>
  )
}
