import { createClient } from '@supabase/supabase-js'

const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

export function getSupabaseClient() {
  if (!url || !key) {
    return null
  }
  return createClient(url, key)
}

// Singleton for client components
let _client: ReturnType<typeof createClient> | null = null

export function supabaseBrowser() {
  if (!url || !key) return null
  if (!_client) {
    _client = createClient(url, key)
  }
  return _client
}
