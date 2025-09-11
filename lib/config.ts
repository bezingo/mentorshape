// Environment configuration utilities

export const getAppUrl = () => {
  // PRIORITY 1: Use NEXT_PUBLIC_NODE_ENV to determine environment
  const nodeEnv = process.env.NEXT_PUBLIC_NODE_ENV || process.env.NODE_ENV
  
  if (nodeEnv === 'production' || process.env.VERCEL === '1') {
    // Production environment - use production URL
    return process.env.NEXT_PUBLIC_APP_URL || 'https://mentorshape.vercel.app'
  }
  
  // PRIORITY 2: Development environment
  if (nodeEnv === 'development') {
    // Check if NEXT_PUBLIC_APP_URL is explicitly overridden for testing
    if (process.env.NEXT_PUBLIC_APP_URL && process.env.NEXT_PUBLIC_APP_URL !== 'http://localhost:3000') {
      console.log('🔍 Using overridden APP_URL for local testing:', process.env.NEXT_PUBLIC_APP_URL)
      return process.env.NEXT_PUBLIC_APP_URL
    }
    
    // Default local development
    return typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000'
  }
  
  // PRIORITY 3: Fallback - use environment variable or auto-detect
  if (process.env.NEXT_PUBLIC_APP_URL) {
    return process.env.NEXT_PUBLIC_APP_URL
  }
  
  // PRIORITY 4: Browser environment auto-detection
  if (typeof window !== 'undefined') {
    return window.location.origin
  }
  
  // PRIORITY 5: Final fallback
  return 'http://localhost:3000'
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

// Debug function to help troubleshoot URL issues
export const debugUrlConfig = () => {
  const config = {
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    NEXT_PUBLIC_NODE_ENV: process.env.NEXT_PUBLIC_NODE_ENV,
    NODE_ENV: process.env.NODE_ENV,
    VERCEL: process.env.VERCEL,
    windowOrigin: typeof window !== 'undefined' ? window.location.origin : 'N/A (server)',
    calculatedAppUrl: getAppUrl(),
    calculatedCallbackUrl: getAuthCallbackUrl(),
  }
  
  console.log('🔍 URL Configuration Debug:', config)
  return config
}
