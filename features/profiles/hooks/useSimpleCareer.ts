'use client'

import { useState } from 'react'
import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query'

export interface Career {
  id: string
  user_id: string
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
  updated_at: string
  _optimistic?: boolean
}

// Simple toast hook
export function useToast() {
  const [toast, setToast] = useState<{type: 'success' | 'error', message: string} | null>(null)

  const showToast = (type: 'success' | 'error', message: string) => {
    setToast({ type, message })
    setTimeout(() => setToast(null), 3000)
  }

  return { toast, showToast }
}

// Hook to fetch careers with TanStack Query - OPTIMIZED FOR SPEED
export function useCareersQuery() {
  return useQuery({
    queryKey: ['careers'],
    queryFn: async () => {
      const response = await fetch('/api/features/profiles/career', {
        credentials: 'include',
      })

      if (!response.ok) {
        throw new Error('Failed to fetch careers')
      }

      const data = await response.json()
      return data.careers || []
    },
    staleTime: 5 * 60 * 1000, // 5 minutes - data stays fresh longer
    gcTime: 10 * 60 * 1000,   // 10 minutes - keep in cache longer
    refetchOnWindowFocus: false, // Don't refetch when user returns to tab
    retry: 1, // Only retry once on failure for faster error feedback
  })
}

// Prefetch careers data - call this early to warm the cache
export function usePrefetchCareers() {
  const queryClient = useQueryClient()
  
  return () => {
    queryClient.prefetchQuery({
      queryKey: ['careers'],
      queryFn: async () => {
        const response = await fetch('/api/features/profiles/career', {
          credentials: 'include',
        })
        if (!response.ok) throw new Error('Failed to fetch careers')
        const data = await response.json()
        return data.careers || []
      },
      staleTime: 5 * 60 * 1000,
    })
  }
}

// Simple optimistic career creation
export function useCreateCareerOptimistic() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: any) => {
      const response = await fetch('/api/features/profiles/career', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to add career experience')
      }

      return response.json()
    },
    onMutate: async (newCareer) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['careers'] })

      // Snapshot previous value
      const previousCareers = queryClient.getQueryData(['careers']) || []

      // Optimistically update with temporary ID
      const optimisticCareer = {
        ...newCareer,
        id: `temp_${Date.now()}`,
        user_id: 'temp',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        _optimistic: true
      }

      // Add new career and sort properly (current positions first, then by date)
      const newCareers = [optimisticCareer, ...(previousCareers as Career[])]
        .sort((a, b) => {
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

      queryClient.setQueryData(['careers'], newCareers)

      return { previousCareers }
    },
    onSuccess: (data) => {
      // Replace optimistic data with real data
      queryClient.invalidateQueries({ queryKey: ['careers'] })
    },
    onError: (error, variables, context) => {
      // Rollback optimistic update
      if (context?.previousCareers) {
        queryClient.setQueryData(['careers'], context.previousCareers)
      }
    }
  })
}

// Simple optimistic career update
export function useUpdateCareerOptimistic() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ id, ...data }: { id: string } & Partial<Career>) => {
      const response = await fetch(`/api/features/profiles/career/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to update career experience')
      }

      return response.json()
    },
    onMutate: async (updatedCareer) => {
      await queryClient.cancelQueries({ queryKey: ['careers'] })
      
      const previousCareers = queryClient.getQueryData(['careers']) || []
      
      // Optimistically update the specific career and re-sort
      const updatedCareers = (previousCareers as Career[])
        .map(career => 
          career.id === updatedCareer.id 
            ? { ...career, ...updatedCareer, _optimistic: true }
            : career
        )
        .sort((a, b) => {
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
      
      queryClient.setQueryData(['careers'], updatedCareers)
      
      return { previousCareers }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['careers'] })
    },
    onError: (error, variables, context) => {
      if (context?.previousCareers) {
        queryClient.setQueryData(['careers'], context.previousCareers)
      }
    }
  })
}

// Simple optimistic career delete
export function useDeleteCareerOptimistic() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/features/profiles/career/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to delete career experience')
      }

      return response.json()
    },
    onMutate: async (careerIdToDelete) => {
      await queryClient.cancelQueries({ queryKey: ['careers'] })
      
      const previousCareers = queryClient.getQueryData(['careers']) || []
      
      // Optimistically remove the career
      const filteredCareers = (previousCareers as Career[]).filter(
        career => career.id !== careerIdToDelete
      )
      
      queryClient.setQueryData(['careers'], filteredCareers)
      
      return { previousCareers }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['careers'] })
    },
    onError: (error, variables, context) => {
      if (context?.previousCareers) {
        queryClient.setQueryData(['careers'], context.previousCareers)
      }
    }
  })
}
