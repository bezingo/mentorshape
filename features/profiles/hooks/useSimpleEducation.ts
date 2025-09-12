'use client'

import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query'

export interface Education {
  id: string
  user_id: string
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
  updated_at: string
  _optimistic?: boolean
}

// Hook to fetch education with TanStack Query
export function useEducationQuery() {
  return useQuery({
    queryKey: ['education'],
    queryFn: async () => {
      const response = await fetch('/api/features/profiles/education', {
        credentials: 'include',
      })

      if (!response.ok) {
        throw new Error('Failed to fetch education')
      }

      const data = await response.json()
      return data.education || []
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000,   // 10 minutes
    refetchOnWindowFocus: false,
    retry: 1,
  })
}

// Simple optimistic education creation
export function useCreateEducationOptimistic() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: any) => {
      const response = await fetch('/api/features/profiles/education', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to add education')
      }

      return response.json()
    },
    onMutate: async (newEducation) => {
      await queryClient.cancelQueries({ queryKey: ['education'] })
      
      const previousEducation = queryClient.getQueryData(['education']) || []
      
      const optimisticEducation = {
        ...newEducation,
        id: `temp_${Date.now()}`,
        user_id: 'temp',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        _optimistic: true
      }

      // Add new education and sort properly (current first, then by date)
      const newEducations = [optimisticEducation, ...(previousEducation as Education[])]
        .sort((a, b) => {
          // Current positions always come first
          if (a.is_current && !b.is_current) return -1
          if (!a.is_current && b.is_current) return 1
          
          // For current education, sort by start date (most recent first)
          if (a.is_current && b.is_current) {
            if (a.start_year !== b.start_year) return b.start_year - a.start_year
            return b.start_month - a.start_month
          }
          
          // For completed education, sort by end date (most recent first)
          const aEndYear = a.end_year || a.start_year
          const bEndYear = b.end_year || b.start_year
          const aEndMonth = a.end_month || a.start_month
          const bEndMonth = b.end_month || b.start_month
          
          if (aEndYear !== bEndYear) return bEndYear - aEndYear
          return bEndMonth - aEndMonth
        })

      queryClient.setQueryData(['education'], newEducations)
      
      return { previousEducation }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['education'] })
    },
    onError: (error, variables, context) => {
      if (context?.previousEducation) {
        queryClient.setQueryData(['education'], context.previousEducation)
      }
    }
  })
}

// Simple optimistic education update
export function useUpdateEducationOptimistic() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ id, ...data }: { id: string } & Partial<Education>) => {
      const response = await fetch(`/api/features/profiles/education/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to update education')
      }

      return response.json()
    },
    onMutate: async (updatedEducation) => {
      await queryClient.cancelQueries({ queryKey: ['education'] })
      
      const previousEducation = queryClient.getQueryData(['education']) || []
      
      // Optimistically update the specific education and re-sort
      const updatedEducations = (previousEducation as Education[])
        .map(edu => 
          edu.id === updatedEducation.id 
            ? { ...edu, ...updatedEducation, _optimistic: true }
            : edu
        )
        .sort((a, b) => {
          // Current positions always come first
          if (a.is_current && !b.is_current) return -1
          if (!a.is_current && b.is_current) return 1
          
          // For current education, sort by start date (most recent first)
          if (a.is_current && b.is_current) {
            if (a.start_year !== b.start_year) return b.start_year - a.start_year
            return b.start_month - a.start_month
          }
          
          // For completed education, sort by end date (most recent first)
          const aEndYear = a.end_year || a.start_year
          const bEndYear = b.end_year || b.start_year
          const aEndMonth = a.end_month || a.start_month
          const bEndMonth = b.end_month || b.start_month
          
          if (aEndYear !== bEndYear) return bEndYear - aEndYear
          return bEndMonth - aEndMonth
        })
      
      queryClient.setQueryData(['education'], updatedEducations)
      
      return { previousEducation }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['education'] })
    },
    onError: (error, variables, context) => {
      if (context?.previousEducation) {
        queryClient.setQueryData(['education'], context.previousEducation)
      }
    }
  })
}

// Simple optimistic education delete
export function useDeleteEducationOptimistic() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/features/profiles/education/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to delete education')
      }

      return response.json()
    },
    onMutate: async (educationIdToDelete) => {
      await queryClient.cancelQueries({ queryKey: ['education'] })
      
      const previousEducation = queryClient.getQueryData(['education']) || []
      
      // Optimistically remove the education
      const filteredEducation = (previousEducation as Education[]).filter(
        edu => edu.id !== educationIdToDelete
      )
      
      queryClient.setQueryData(['education'], filteredEducation)
      
      return { previousEducation }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['education'] })
    },
    onError: (error, variables, context) => {
      if (context?.previousEducation) {
        queryClient.setQueryData(['education'], context.previousEducation)
      }
    }
  })
}
