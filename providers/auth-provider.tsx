'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { getAuthCallbackUrl, getAppUrl, debugUrlConfig } from '@/lib/config'
import { AuthUser, AuthSession, AuthState, AuthActions } from '@/features/auth/types/auth'

const AuthContext = createContext<AuthState & AuthActions | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [session, setSession] = useState<AuthSession | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const supabase = createClient()

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session as AuthSession)
      setUser(session?.user as AuthUser || null)
      setLoading(false)
    })

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      setSession(session as AuthSession)
      setUser(session?.user as AuthUser || null)
      setLoading(false)
      setError(null)
    })

    return () => subscription.unsubscribe()
  }, [supabase.auth])

  const signIn = async ({ email, password }: { email: string; password: string }) => {
    try {
      setLoading(true)
      setError(null)
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) throw error
    } catch (error) {
      setError(error instanceof Error ? error.message : 'An error occurred')
      throw error
    } finally {
      setLoading(false)
    }
  }

  const signUp = async ({ email, password, fullName }: { email: string; password: string; fullName: string }) => {
    try {
      setLoading(true)
      setError(null)
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
          },
        },
      })
      if (error) throw error
    } catch (error) {
      setError(error instanceof Error ? error.message : 'An error occurred')
      throw error
    } finally {
      setLoading(false)
    }
  }

  const signInWithOAuth = async ({ provider, redirectTo }: { provider: 'google' | 'linkedin'; redirectTo?: string }) => {
    try {
      setLoading(true)
      setError(null)
      
      // Debug URL configuration
      const urlConfig = debugUrlConfig()
      const finalRedirectTo = redirectTo || getAuthCallbackUrl()
      
      console.log(`🔍 OAuth Sign-in Debug:`, {
        provider,
        finalRedirectTo,
        urlConfig
      })
      
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: finalRedirectTo,
        },
      })
      if (error) throw error
    } catch (error) {
      setError(error instanceof Error ? error.message : 'An error occurred')
      throw error
    } finally {
      setLoading(false)
    }
  }

  const signInWithMagicLink = async (email: string) => {
    try {
      setLoading(true)
      setError(null)
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: getAuthCallbackUrl(),
        },
      })
      if (error) throw error
    } catch (error) {
      setError(error instanceof Error ? error.message : 'An error occurred')
      throw error
    } finally {
      setLoading(false)
    }
  }

  const signOut = async () => {
    try {
      setLoading(true)
      setError(null)
      
      const { error } = await supabase.auth.signOut()
      if (error) throw error
      
      // Clear local state
      setUser(null)
      setSession(null)
      
      // Redirect to home page after successful logout
      if (typeof window !== 'undefined') {
        window.location.href = '/'
      }
      
    } catch (error) {
      setError(error instanceof Error ? error.message : 'An error occurred')
      console.error('Sign out error:', error)
    } finally {
      setLoading(false)
    }
  }

  const resetPassword = async (email: string) => {
    try {
      setLoading(true)
      setError(null)
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${getAppUrl()}/auth/reset-password`,
      })
      if (error) throw error
    } catch (error) {
      setError(error instanceof Error ? error.message : 'An error occurred')
      throw error
    } finally {
      setLoading(false)
    }
  }

  const updateProfile = async (updates: Record<string, unknown>) => {
    try {
      setLoading(true)
      setError(null)
      const { error } = await supabase.auth.updateUser({
        data: updates,
      })
      if (error) throw error
    } catch (error) {
      setError(error instanceof Error ? error.message : 'An error occurred')
      throw error
    } finally {
      setLoading(false)
    }
  }

  const value = {
    user,
    session,
    loading,
    error,
    signIn,
    signUp,
    signInWithOAuth,
    signInWithMagicLink,
    signOut,
    resetPassword,
    updateProfile,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
