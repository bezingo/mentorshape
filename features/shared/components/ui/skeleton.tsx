'use client'

interface SkeletonProps {
  className?: string
  width?: string
  height?: string
}

export function Skeleton({ className = '', width = 'w-full', height = 'h-4' }: SkeletonProps) {
  return (
    <div 
      className={`animate-pulse bg-gray-200 rounded ${width} ${height} ${className}`}
    />
  )
}

// Career item skeleton
export function CareerItemSkeleton() {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4">
      <div className="flex items-start gap-3">
        <Skeleton className="w-10 h-10 rounded-lg" />
        <div className="flex-1 space-y-2">
          <Skeleton className="w-3/4 h-5" />
          <Skeleton className="w-1/2 h-4" />
          <Skeleton className="w-2/3 h-3" />
          <Skeleton className="w-1/3 h-3" />
        </div>
        <div className="flex gap-1">
          <Skeleton className="w-8 h-8 rounded-lg" />
          <Skeleton className="w-8 h-8 rounded-lg" />
        </div>
      </div>
    </div>
  )
}

// Profile header skeleton
export function ProfileHeaderSkeleton() {
  return (
    <div className="bg-white rounded-xl shadow-sm p-8">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex flex-col items-center md:items-start">
          <Skeleton className="w-24 h-24 rounded-full" />
        </div>
        <div className="flex-1">
          <div className="space-y-3">
            <Skeleton className="w-1/2 h-8" />
            <Skeleton className="w-2/3 h-4" />
            <Skeleton className="w-1/2 h-4" />
            <Skeleton className="w-1/3 h-4" />
          </div>
          <div className="flex gap-3 mt-6">
            <Skeleton className="w-32 h-10 rounded-lg" />
            <Skeleton className="w-32 h-10 rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  )
}

// Section skeleton
export function SectionSkeleton({ title, itemCount = 3 }: { title: string; itemCount?: number }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-8">
      <div className="flex items-center justify-between mb-6">
        <Skeleton className="w-40 h-6" />
        <Skeleton className="w-32 h-5" />
      </div>
      <div className="space-y-4">
        {Array.from({ length: itemCount }).map((_, i) => (
          <CareerItemSkeleton key={i} />
        ))}
      </div>
    </div>
  )
}
