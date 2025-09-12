'use client'

import { useState } from 'react'
import { Briefcase } from 'lucide-react'
import { CareerItem } from './career-item'
import { CareerExperienceForm } from './career-experience-form'
import { useCareersQuery, type Career } from '@/features/profiles/hooks/useSimpleCareer'
import { CareerItemSkeleton } from '@/features/shared/components/ui/skeleton'

export function CareerSection() {
  const [showCareerForm, setShowCareerForm] = useState(false)
  const { data: liveCareerData, isLoading: careersLoading, isFetching } = useCareersQuery()
  
  // Show skeleton only on initial load, not on background refetches
  const showSkeleton = careersLoading && !liveCareerData

  const handleFormSuccess = () => {
    // TanStack Query handles data refreshing automatically via optimistic updates
    console.log('Career form success - data will update automatically')
  }

  return (
    <>
      {/* Career Path */}
      <div className="bg-white rounded-xl shadow-sm p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <Briefcase className="h-5 w-5 text-blue-600" />
            Career Path
            {/* Subtle loading indicator for background updates */}
            {isFetching && liveCareerData && (
              <div className="w-3 h-3 bg-blue-600 rounded-full animate-pulse"></div>
            )}
          </h2>
          <button 
            onClick={() => setShowCareerForm(true)}
            className="text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            + Add Experience
          </button>
        </div>

        {liveCareerData && liveCareerData.length > 0 ? (
          <div className="space-y-4">
            {liveCareerData
              .sort((a: Career, b: Career) => {
                // 1. Current positions always come first
                if (a.is_current && !b.is_current) return -1
                if (!a.is_current && b.is_current) return 1
                
                // 2. If both are current or both are not current, sort by end date (most recent first)
                if (a.is_current && b.is_current) {
                  // For current positions, sort by start date (most recent start first)
                  if (a.start_year !== b.start_year) return b.start_year - a.start_year
                  return b.start_month - a.start_month
                }
                
                // 3. For non-current positions, sort by end date (most recent end first)
                const aEndYear = a.end_year || a.start_year
                const bEndYear = b.end_year || b.start_year
                const aEndMonth = a.end_month || a.start_month
                const bEndMonth = b.end_month || b.start_month
                
                if (aEndYear !== bEndYear) return bEndYear - aEndYear
                return bEndMonth - aEndMonth
              })
              .map((career: Career) => (
                <CareerItem key={career.id} career={career} />
              ))}
          </div>
        ) : showSkeleton ? (
          <div className="space-y-4">
            {/* Show skeleton items while loading */}
            <CareerItemSkeleton />
            <CareerItemSkeleton />
            <CareerItemSkeleton />
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <Briefcase className="h-12 w-12 mx-auto mb-4 text-gray-300" />
            <p>No career experience added yet</p>
            <button 
              onClick={() => setShowCareerForm(true)}
              className="mt-2 text-blue-600 hover:text-blue-700"
            >
              Add your first experience
            </button>
          </div>
        )}
      </div>

      {/* Career Form Modal */}
      <CareerExperienceForm 
        isOpen={showCareerForm}
        onClose={() => setShowCareerForm(false)}
        onSuccess={handleFormSuccess}
      />
    </>
  )
}
