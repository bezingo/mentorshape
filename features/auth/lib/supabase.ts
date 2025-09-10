// Re-export Supabase clients from centralized location
export { createClient as createSupabaseClient } from '@/lib/supabase/client'
export { createClient as createSupabaseServerClient } from '@/lib/supabase/server'

// Admin Supabase client (with service role key) - only for admin operations
import { createClient } from '@supabase/supabase-js'

export const createSupabaseAdminClient = () => {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!
  
  return createClient(supabaseUrl, supabaseServiceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  })
}
