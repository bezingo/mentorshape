'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { X, Briefcase, Calendar } from 'lucide-react'
import { 
  careerExperienceSchema, 
  type CareerExperienceFormData,
  MONTHS,
  COUNTRIES,
  YEARS
} from '@/features/profiles/validations/profile-schemas'
import { useCreateCareerOptimistic, useUpdateCareerOptimistic, type Career } from '@/features/profiles/hooks/useSimpleCareer'

interface CareerExperienceFormProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
  initialData?: Career
  mode?: 'create' | 'edit'
}

export function CareerExperienceForm({ 
  isOpen, 
  onClose, 
  onSuccess, 
  initialData, 
  mode = 'create' 
}: CareerExperienceFormProps) {
  const createCareerMutation = useCreateCareerOptimistic()
  const updateCareerMutation = useUpdateCareerOptimistic()
  
  const isEditMode = mode === 'edit'
  const mutation = isEditMode ? updateCareerMutation : createCareerMutation

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
    setValue,
  } = useForm<CareerExperienceFormData>({
    resolver: zodResolver(careerExperienceSchema),
    defaultValues: initialData ? {
      job_title: initialData.job_title,
      company_name: initialData.company_name,
      country: initialData.country || '',
      city: initialData.city || '',
      start_month: initialData.start_month,
      start_year: initialData.start_year,
      end_month: initialData.end_month || undefined,
      end_year: initialData.end_year || undefined,
      is_current: initialData.is_current,
    } : {
      is_current: false,
      start_month: new Date().getMonth() + 1,
      start_year: new Date().getFullYear(),
    }
  })

  // Debug logging (after useForm hook)
  console.log('CareerExperienceForm rendered with isOpen:', isOpen)
  console.log('Form errors:', errors)
  console.log('Mutation state:', { 
    mode,
    isPending: mutation.isPending,
    isSuccess: mutation.isSuccess,
    isError: mutation.isError 
  })

  const isCurrent = watch('is_current')

  // Clear end date fields when current position is checked
  useEffect(() => {
    if (isCurrent) {
      setValue('end_month', undefined)
      setValue('end_year', undefined)
    }
  }, [isCurrent, setValue])

  const onSubmit = async (data: CareerExperienceFormData) => {
    // Clean up data for current positions (remove end dates)
    const cleanedData = {
      ...data,
      end_month: data.is_current ? undefined : data.end_month,
      end_year: data.is_current ? undefined : data.end_year,
    }
    
    console.log('Career form submitted with data:', cleanedData)
    
    // Use optimistic mutation - this provides instant UI feedback!
    if (isEditMode && initialData) {
      // Update existing career
      updateCareerMutation.mutate({ id: initialData.id, ...cleanedData }, {
        onSuccess: () => {
          console.log('Career updated successfully with optimistic UI')
          reset()
          onSuccess() // Refresh parent component data
          onClose()   // Close modal immediately
        },
        onError: (error) => {
          console.error('Career update failed:', error)
          // Error is automatically handled by the optimistic system
        }
      })
    } else {
      // Create new career
      createCareerMutation.mutate(cleanedData, {
        onSuccess: () => {
          console.log('Career created successfully with optimistic UI')
          reset()
          onSuccess() // Refresh parent component data
          onClose()   // Close modal immediately
        },
        onError: (error) => {
          console.error('Career creation failed:', error)
          // Error is automatically handled by the optimistic system
        }
      })
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Briefcase className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                {isEditMode ? 'Edit Career Experience' : 'Add Career Experience'}
              </h2>
              <p className="text-sm text-gray-600">
                {isEditMode ? 'Update your professional background' : 'Share your professional background'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>


        {/* Form */}
        <form onSubmit={(e) => {
          console.log('Form submit event triggered')
          handleSubmit(onSubmit)(e)
        }} className="p-6 space-y-6">
          {/* Job Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Job Title *
              </label>
              <input
                {...register('job_title')}
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., Senior Product Manager"
              />
              {errors.job_title && (
                <p className="text-red-600 text-sm mt-1">{errors.job_title.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Company Name *
              </label>
              <input
                {...register('company_name')}
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., Google, Microsoft"
              />
              {errors.company_name && (
                <p className="text-red-600 text-sm mt-1">{errors.company_name.message}</p>
              )}
            </div>
          </div>

          {/* Location */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Country *
              </label>
              <select
                {...register('country')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select country</option>
                {COUNTRIES.map((country) => (
                  <option key={country} value={country}>{country}</option>
                ))}
              </select>
              {errors.country && (
                <p className="text-red-600 text-sm mt-1">{errors.country.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                City *
              </label>
              <input
                {...register('city')}
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., New York, London"
              />
              {errors.city && (
                <p className="text-red-600 text-sm mt-1">{errors.city.message}</p>
              )}
            </div>
          </div>

          {/* Current Position Toggle */}
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
            <input
              {...register('is_current')}
              type="checkbox"
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label className="text-sm font-medium text-gray-700">
              This is my current position
            </label>
          </div>

          {/* Date Range */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900 flex items-center gap-2">
              <Calendar className="h-5 w-5 text-blue-600" />
              Employment Period
            </h3>
            
            {/* Start Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Start Date *
              </label>
              <div className="grid grid-cols-2 gap-3">
                <select
                  {...register('start_month', { valueAsNumber: true })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {MONTHS.map((month) => (
                    <option key={month.value} value={month.value}>{month.label}</option>
                  ))}
                </select>
                <select
                  {...register('start_year', { valueAsNumber: true })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {YEARS.map((year) => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
              </div>
              {(errors.start_month || errors.start_year) && (
                <p className="text-red-600 text-sm mt-1">
                  {errors.start_month?.message || errors.start_year?.message}
                </p>
              )}
            </div>

            {/* End Date */}
            {!isCurrent && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  End Date *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <select
                    {...register('end_month', { valueAsNumber: true })}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Month</option>
                    {MONTHS.map((month) => (
                      <option key={month.value} value={month.value}>{month.label}</option>
                    ))}
                  </select>
                  <select
                    {...register('end_year', { valueAsNumber: true })}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Year</option>
                    {YEARS.map((year) => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </select>
                </div>
                {(errors.end_month || errors.end_year) && (
                  <p className="text-red-600 text-sm mt-1">
                    {errors.end_month?.message || errors.end_year?.message}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Form Actions */}
          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              disabled={mutation.isPending}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={mutation.isPending}
              onClick={(e) => {
                console.log('Submit button clicked', { 
                  mode,
                  isPending: mutation.isPending, 
                  disabled: mutation.isPending 
                })
              }}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {mutation.isPending ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  {isEditMode ? 'Updating...' : 'Adding...'}
                </>
              ) : (
                isEditMode ? 'Update Experience' : 'Add Experience'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
