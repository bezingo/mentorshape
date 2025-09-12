'use client'

import { useState } from 'react'
import { Edit, Trash2, GraduationCap, MapPin, Calendar } from 'lucide-react'
import { useDeleteEducationOptimistic, type Education } from '@/features/profiles/hooks/useSimpleEducation'

interface EducationItemProps {
  education: Education
}

export function EducationItem({ education }: EducationItemProps) {
  const [showEditForm, setShowEditForm] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  
  const deleteMutation = useDeleteEducationOptimistic()

  const handleDelete = () => {
    deleteMutation.mutate(education.id, {
      onSuccess: () => {
        setShowDeleteConfirm(false)
      }
    })
  }

  const formatDate = (month: number, year: number) => {
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    return `${monthNames[month - 1]} ${year}`
  }

  const isOptimistic = education._optimistic

  return (
    <>
      <div className={`
        bg-white border rounded-lg p-4 hover:shadow-md transition-shadow
        ${isOptimistic ? 'border-green-200 bg-green-50' : 'border-gray-200'}
        ${deleteMutation.isPending ? 'opacity-50' : ''}
      `}>
        {/* Header with actions */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <GraduationCap className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{education.qualification}</h3>
              <p className="text-green-600 text-sm">{education.school_university}</p>
            </div>
          </div>
          
          {/* Action buttons */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => setShowEditForm(true)}
              disabled={deleteMutation.isPending}
              className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors disabled:opacity-50"
              title="Edit education"
            >
              <Edit className="h-4 w-4" />
            </button>
            <button
              onClick={() => setShowDeleteConfirm(true)}
              disabled={deleteMutation.isPending}
              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
              title="Delete education"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Details */}
        <div className="space-y-2 text-sm text-gray-600">
          {/* Location */}
          {(education.city || education.country) && (
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>
                {[education.city, education.country].filter(Boolean).join(', ')}
              </span>
            </div>
          )}

          {/* Duration */}
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>
              {formatDate(education.start_month, education.start_year)} - {' '}
              {education.is_current 
                ? 'Present' 
                : education.end_month && education.end_year 
                  ? formatDate(education.end_month, education.end_year)
                  : 'Unknown'
              }
            </span>
            {education.is_current && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                Current
              </span>
            )}
          </div>
        </div>

        {/* Optimistic indicator */}
        {isOptimistic && (
          <div className="mt-3 text-xs text-green-600 font-medium">
            ✨ Saving...
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full">
            {/* Header */}
            <div className="flex items-center gap-3 p-6 border-b border-gray-200">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <Trash2 className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">Delete Education</h2>
                <p className="text-sm text-gray-600">This action cannot be undone</p>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <p className="text-gray-700 mb-4">
                Are you sure you want to delete your education at{' '}
                <span className="font-semibold">{education.school_university}</span> for{' '}
                <span className="font-semibold">{education.qualification}</span>?
              </p>
              
              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  disabled={deleteMutation.isPending}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {deleteMutation.isPending ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      Deleting...
                    </>
                  ) : (
                    'Delete'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
