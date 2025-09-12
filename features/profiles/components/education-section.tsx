'use client'

import { useState } from 'react'
import { GraduationCap } from 'lucide-react'
import { EducationForm } from './education-form'
import { EducationItem } from './education-item'
import { useEducationQuery, type Education } from '@/features/profiles/hooks/useSimpleEducation'

interface EducationSectionProps {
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
    created_at?: string
  }> | null
}

export function EducationSection({ education }: EducationSectionProps) {
  const [showEducationForm, setShowEducationForm] = useState(false)
  const { data: liveEducationData, isLoading: educationLoading } = useEducationQuery()
  
  // Use live data if available, fallback to prop data
  const educationData = liveEducationData || education || []

  const handleFormSuccess = () => {
    console.log('Education form success')
  }

  return (
    <>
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

        {educationData && educationData.length > 0 ? (
          <div className="space-y-4">
            {educationData
              .sort((a: Education, b: Education) => {
                // Sort by current first, then by end date
                if (a.is_current && !b.is_current) return -1
                if (!a.is_current && b.is_current) return 1
                
                const aEnd = a.end_year || new Date().getFullYear()
                const bEnd = b.end_year || new Date().getFullYear()
                return bEnd - aEnd
              })
              .map((edu: Education) => (
                <EducationItem key={edu.id} education={edu} />
              ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <GraduationCap className="h-12 w-12 mx-auto mb-4 text-gray-300" />
            <p>No education added yet</p>
            <button 
              onClick={() => setShowEducationForm(true)}
              className="mt-2 text-blue-600 hover:text-blue-700"
            >
              Add your first education
            </button>
          </div>
        )}
      </div>

      {/* Education Form Modal */}
      <EducationForm 
        isOpen={showEducationForm}
        onClose={() => setShowEducationForm(false)}
        onSuccess={handleFormSuccess}
      />
    </>
  )
}
