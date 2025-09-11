// Environment configuration utilities

export const getAppUrl = () => {
  // PRIORITY 1: Always use NEXT_PUBLIC_APP_URL if explicitly set
  if (process.env.NEXT_PUBLIC_APP_URL) {
    console.log('🔍 Using NEXT_PUBLIC_APP_URL:', process.env.NEXT_PUBLIC_APP_URL)
    return process.env.NEXT_PUBLIC_APP_URL
  }
  
  // PRIORITY 2: Detect Vercel environment
  if (process.env.VERCEL === '1') {
    console.log('🔍 Detected Vercel environment, using production URL')
    return 'https://mentorshape.vercel.app'
  }
  
  // PRIORITY 3: Check NODE_ENV
  const nodeEnv = process.env.NEXT_PUBLIC_NODE_ENV || process.env.NODE_ENV
  if (nodeEnv === 'production') {
    console.log('🔍 Production NODE_ENV detected, using production URL')
    return 'https://mentorshape.vercel.app'
  }
  
  // PRIORITY 4: Browser environment auto-detection
  if (typeof window !== 'undefined') {
    const currentUrl = window.location.origin
    console.log('🔍 Browser auto-detection:', currentUrl)
    
    // If we're on vercel.app domain, use it
    if (currentUrl.includes('vercel.app')) {
      return currentUrl
    }
    
    // Otherwise use current origin (localhost for dev)
    return currentUrl
  }
  
  // PRIORITY 5: Server-side fallback
  console.log('🔍 Using server-side fallback: localhost')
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
