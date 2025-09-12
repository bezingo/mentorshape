'use client'

import { useEffect, useState } from 'react'
import { useAuth } from '@/providers/auth-provider'
import { createClient } from '@/lib/supabase/client'
import { 
  Edit, 
  Share2, 
  MapPin, 
  Calendar, 
  Star, 
  Briefcase, 
  GraduationCap,
  Heart,
  Globe,
  Award,
  Building2
} from 'lucide-react'
import { CareerExperienceForm } from '@/features/profiles/components/career-experience-form'
import { EducationForm } from '@/features/profiles/components/education-form'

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
  }>
  traits: {
    languages: string[]
    hobbies: string | null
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
  const [showCareerForm, setShowCareerForm] = useState(false)
  const [showEducationForm, setShowEducationForm] = useState(false)

  // Debug logging for form states
  console.log('Profile page state:', { showCareerForm, showEducationForm })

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

  const handleFormSuccess = () => {
    // Refresh profile data after successful form submission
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
        console.error('Error refreshing profile:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }

  const getLatestCareer = () => {
    if (!profile?.career || profile.career.length === 0) return null
    
    // Find current job first, then most recent
    const currentJob = profile.career.find(c => c.is_current)
    if (currentJob) return currentJob
    
    // Sort by end year/month, then start year/month
    return profile.career.sort((a, b) => {
      const aEnd = a.end_year || new Date().getFullYear()
      const bEnd = b.end_year || new Date().getFullYear()
      return bEnd - aEnd
    })[0]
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

  const formatDateRange = (startMonth: number, startYear: number, endMonth?: number | null, endYear?: number | null, isCurrent?: boolean) => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    const start = `${months[startMonth - 1]} ${startYear}`
    
    if (isCurrent) {
      return `${start} - Present`
    }
    
    if (endMonth && endYear) {
      return `${start} - ${months[endMonth - 1]} ${endYear}`
    }
    
    return start
  }

  const getRoleDisplayName = (role: string, userType: string | null) => {
    if (role === 'admin') return 'Platform Administrator'
    if (!userType) return 'User'
    
    switch (userType) {
      case 'mentor': return 'Mentor'
      case 'mentee': return 'Mentee'
      case 'both': return 'Mentor & Mentee'
      default: return 'User'
    }
  }

  const getProfileRating = () => {
    // TODO: Calculate actual rating from collaborations/reviews
    return 4.8 // Placeholder
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading profile...</p>
        </div>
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
  const rating = getProfileRating()

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Profile Header */}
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
                    <Award className="h-4 w-4" />
                    <span className="text-sm font-medium text-blue-600">
                      {getRoleDisplayName(profile.role, profile.user_type)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`h-4 w-4 ${
                            i < Math.floor(rating) 
                              ? 'text-yellow-400 fill-current' 
                              : 'text-gray-300'
                          }`} 
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">
                      {rating.toFixed(1)} rating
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
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 mt-4 md:mt-0">
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  <Edit className="h-4 w-4" />
                  Edit Profile
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <Share2 className="h-4 w-4" />
                  Share My Page
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Career Path */}
      <div className="bg-white rounded-xl shadow-sm p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <Briefcase className="h-5 w-5 text-blue-600" />
            Career Path
          </h2>
          <button 
            onClick={() => {
              console.log('Add Experience button clicked')
              setShowCareerForm(true)
              console.log('showCareerForm set to true')
            }}
            className="text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            + Add Experience
          </button>
        </div>

        {profile.career && profile.career.length > 0 ? (
          <div className="space-y-4">
            {profile.career
              .sort((a, b) => {
                // Sort by current first, then by end date
                if (a.is_current && !b.is_current) return -1
                if (!a.is_current && b.is_current) return 1
                
                const aEnd = a.end_year || new Date().getFullYear()
                const bEnd = b.end_year || new Date().getFullYear()
                return bEnd - aEnd
              })
              .map((career) => (
                <div key={career.id} className="flex gap-4 p-4 border border-gray-200 rounded-lg">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Building2 className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900">{career.job_title}</h3>
                        <p className="text-blue-600 font-medium">{career.company_name}</p>
                        {(career.city || career.country) && (
                          <p className="text-sm text-gray-500 flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {[career.city, career.country].filter(Boolean).join(', ')}
                          </p>
                        )}
                        <p className="text-sm text-gray-600">
                          {formatDateRange(career.start_month, career.start_year, career.end_month, career.end_year, career.is_current)}
                        </p>
                      </div>
                      {career.is_current && (
                        <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                          Current
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <Briefcase className="h-12 w-12 mx-auto mb-4 text-gray-300" />
            <p>No career experience added yet</p>
            <button className="mt-2 text-blue-600 hover:text-blue-700">
              Add your first experience
            </button>
          </div>
        )}
      </div>

      {/* Education Path */}
      <div className="bg-white rounded-xl shadow-sm p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-green-600" />
            Education Path
          </h2>
          <button 
            onClick={() => setShowEducationForm(true)}
            className="text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            + Add Education
          </button>
        </div>

        {profile.education && profile.education.length > 0 ? (
          <div className="space-y-4">
            {profile.education
              .sort((a, b) => {
                // Sort by current first, then by end date
                if (a.is_current && !b.is_current) return -1
                if (!a.is_current && b.is_current) return 1
                
                const aEnd = a.end_year || new Date().getFullYear()
                const bEnd = b.end_year || new Date().getFullYear()
                return bEnd - aEnd
              })
              .map((education) => (
                <div key={education.id} className="flex gap-4 p-4 border border-gray-200 rounded-lg">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="h-6 w-6 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900">{education.qualification}</h3>
                        <p className="text-green-600 font-medium">{education.school_university}</p>
                        {(education.city || education.country) && (
                          <p className="text-sm text-gray-500 flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {[education.city, education.country].filter(Boolean).join(', ')}
                          </p>
                        )}
                        <p className="text-sm text-gray-600">
                          {formatDateRange(education.start_month, education.start_year, education.end_month, education.end_year, education.is_current)}
                        </p>
                      </div>
                      {education.is_current && (
                        <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                          Current
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <GraduationCap className="h-12 w-12 mx-auto mb-4 text-gray-300" />
            <p>No education added yet</p>
            <button className="mt-2 text-blue-600 hover:text-blue-700">
              Add your education
            </button>
          </div>
        )}
      </div>

      {/* Traits & Interests */}
      <div className="bg-white rounded-xl shadow-sm p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <Heart className="h-5 w-5 text-purple-600" />
            Traits & Interests
          </h2>
          <button className="text-sm text-blue-600 hover:text-blue-700">
            Edit Traits
          </button>
        </div>

        {profile.traits ? (
          <div className="space-y-6">
            {/* Languages */}
            {profile.traits.languages && profile.traits.languages.length > 0 && (
              <div>
                <h3 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  Languages
                </h3>
                <div className="flex flex-wrap gap-2">
                  {profile.traits.languages.map((language, index) => (
                    <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                      {language}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Specializations */}
            {profile.traits.specialize_in && (
              <div>
                <h3 className="font-medium text-gray-900 mb-3">I specialize in</h3>
                <p className="text-gray-700 bg-gray-50 p-3 rounded-lg">{profile.traits.specialize_in}</p>
              </div>
            )}

            {/* Interests */}
            {profile.traits.interested_in && profile.traits.interested_in.length > 0 && (
              <div>
                <h3 className="font-medium text-gray-900 mb-3">Interested in learning</h3>
                <div className="flex flex-wrap gap-2">
                  {profile.traits.interested_in.map((interest, index) => (
                    <span key={index} className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">
                      {interest.replace('_', ' ')}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Mentoring Categories */}
            {profile.traits.mentoring_categories && profile.traits.mentoring_categories.length > 0 && (
              <div>
                <h3 className="font-medium text-gray-900 mb-3">Can mentor in</h3>
                <div className="flex flex-wrap gap-2">
                  {profile.traits.mentoring_categories.map((category, index) => (
                    <span key={index} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                      {category.replace('_', ' ')}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Hobbies */}
            {profile.traits.hobbies && (
              <div>
                <h3 className="font-medium text-gray-900 mb-3">Hobbies & Interests</h3>
                <p className="text-gray-700 bg-gray-50 p-3 rounded-lg">{profile.traits.hobbies}</p>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <Heart className="h-12 w-12 mx-auto mb-4 text-gray-300" />
            <p>No traits and interests added yet</p>
            <button className="mt-2 text-blue-600 hover:text-blue-700">
              Add your interests
            </button>
          </div>
        )}
      </div>

      {/* Profile Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Calendar className="h-6 w-6 text-blue-600" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-1">Member Since</h3>
          <p className="text-sm text-gray-600">
            {new Date(profile.created_at).toLocaleDateString('en-US', { 
              year: 'numeric', 
              month: 'long' 
            })}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Star className="h-6 w-6 text-green-600" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-1">Rating</h3>
          <p className="text-sm text-gray-600">{rating.toFixed(1)} / 5.0</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Award className="h-6 w-6 text-purple-600" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-1">Completions</h3>
          <p className="text-sm text-gray-600">0 goals completed</p>
        </div>
      </div>

      {/* Forms */}
      <CareerExperienceForm 
        isOpen={showCareerForm}
        onClose={() => setShowCareerForm(false)}
        onSuccess={handleFormSuccess}
      />
      
      <EducationForm 
        isOpen={showEducationForm}
        onClose={() => setShowEducationForm(false)}
        onSuccess={handleFormSuccess}
      />
    </div>
  )
}
