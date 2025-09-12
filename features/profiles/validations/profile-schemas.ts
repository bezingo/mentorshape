import { z } from 'zod'

// Career Experience Schema
export const careerExperienceSchema = z.object({
  job_title: z.string().min(2, 'Job title must be at least 2 characters'),
  company_name: z.string().min(2, 'Company name must be at least 2 characters'),
  country: z.string().min(1, 'Please select a country'),
  city: z.string().min(2, 'City must be at least 2 characters'),
  start_month: z.number().min(1).max(12),
  start_year: z.number().min(1950).max(new Date().getFullYear()),
  end_month: z.number().min(1).max(12).optional(),
  end_year: z.number().min(1950).max(new Date().getFullYear() + 5).optional(),
  is_current: z.boolean(),
}).refine(
  (data) => {
    if (data.is_current) {
      return true // No end date validation for current positions
    }
    return data.end_month && data.end_year // Require end date for non-current positions
  },
  {
    message: 'End date is required for non-current positions',
    path: ['end_month'],
  }
).refine(
  (data) => {
    if (data.is_current || !data.end_year || !data.end_month) {
      return true
    }
    const startDate = new Date(data.start_year, data.start_month - 1)
    const endDate = new Date(data.end_year, data.end_month - 1)
    return endDate > startDate
  },
  {
    message: 'End date must be after start date',
    path: ['end_month'],
  }
)

// Education Schema
export const educationSchema = z.object({
  qualification: z.string().min(2, 'Qualification must be at least 2 characters'),
  school_university: z.string().min(2, 'School/University name must be at least 2 characters'),
  country: z.string().min(1, 'Please select a country'),
  city: z.string().min(2, 'City must be at least 2 characters'),
  start_month: z.number().min(1).max(12),
  start_year: z.number().min(1950).max(new Date().getFullYear()),
  end_month: z.number().min(1).max(12).optional(),
  end_year: z.number().min(1950).max(new Date().getFullYear() + 10).optional(),
  is_current: z.boolean(),
}).refine(
  (data) => {
    if (data.is_current) {
      return true // No end date validation for current education
    }
    return data.end_month && data.end_year // Require end date for completed education
  },
  {
    message: 'End date is required for completed education',
    path: ['end_month'],
  }
).refine(
  (data) => {
    if (data.is_current || !data.end_year || !data.end_month) {
      return true
    }
    const startDate = new Date(data.start_year, data.start_month - 1)
    const endDate = new Date(data.end_year, data.end_month - 1)
    return endDate > startDate
  },
  {
    message: 'End date must be after start date',
    path: ['end_month'],
  }
)

export type CareerExperienceFormData = z.infer<typeof careerExperienceSchema>
export type EducationFormData = z.infer<typeof educationSchema>

// Common data
export const MONTHS = [
  { value: 1, label: 'January' },
  { value: 2, label: 'February' },
  { value: 3, label: 'March' },
  { value: 4, label: 'April' },
  { value: 5, label: 'May' },
  { value: 6, label: 'June' },
  { value: 7, label: 'July' },
  { value: 8, label: 'August' },
  { value: 9, label: 'September' },
  { value: 10, label: 'October' },
  { value: 11, label: 'November' },
  { value: 12, label: 'December' },
]

export const COUNTRIES = [
  'United States', 'Canada', 'United Kingdom', 'Germany', 'France',
  'Australia', 'Japan', 'Singapore', 'India', 'United Arab Emirates',
  'Netherlands', 'Sweden', 'Switzerland', 'Brazil', 'Mexico',
  'Spain', 'Italy', 'South Korea', 'China', 'Other'
]

// Generate years from 1950 to current year + 5
export const YEARS = Array.from(
  { length: new Date().getFullYear() - 1950 + 6 }, 
  (_, i) => new Date().getFullYear() - i + 5
).reverse()
