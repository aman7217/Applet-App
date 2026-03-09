import { createBrowserClient, SupabaseClient } from '@supabase/ssr'

// Minimal no-op client used when env vars are missing. It fulfills the
// basic shape used across the app but doesn't talk to any backend.
function createNoopClient(): SupabaseClient {
  const noop = async () => ({ data: null, error: null })
  const auth = {
    getSession: noop,
    getUser: noop,
    signInWithPassword: async () => ({ error: new Error('Supabase not configured') }),
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
    signOut: noop,
  }
  const from = () => ({ select: noop, insert: noop, update: noop, delete: noop })

  // @ts-ignore - return a very small object that matches the interface
  return { auth, from } as SupabaseClient
}

export function createClient(): SupabaseClient {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!url || !key) {
    console.warn(
      'Supabase credentials not found. Falling back to no-op client. ' +
        'Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY for full functionality.',
    )
    return createNoopClient()
  }

  return createBrowserClient(url, key)
}
