// Environment configuration utilities

export const getAppUrl = () => {
  // Check if we're in browser environment
  if (typeof window !== 'undefined') {
    // Browser environment - check if we're on localhost
    const currentUrl = window.location.origin
    
    // If NEXT_PUBLIC_APP_URL is set, use it
    if (process.env.NEXT_PUBLIC_APP_URL) {
      return process.env.NEXT_PUBLIC_APP_URL
    }
    
    // Auto-detect based on hostname
    if (currentUrl.includes('localhost') || currentUrl.includes('127.0.0.1')) {
      return currentUrl // Use localhost for local development
    } else if (currentUrl.includes('vercel.app')) {
      return currentUrl // Use Vercel URL for deployed app
    }
    
    return currentUrl
  }
  
  // Server environment - use env var or default
  return process.env.NEXT_PUBLIC_APP_URL || 'https://mentorshape.vercel.app'
}

export const getAuthCallbackUrl = () => {
  return `${getAppUrl()}/auth/callback`
}

export const isProduction = () => {
  return process.env.NODE_ENV === 'production'
}

export const isDevelopment = () => {
  return process.env.NODE_ENV === 'development'
}

export const isVercelDeployment = () => {
  return process.env.VERCEL === '1'
}
