import { createServerClient, SupabaseClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

// no-op version copied from client.ts; we can reuse if needed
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
  // @ts-ignore
  return { auth, from } as SupabaseClient
}

/**
 * Especially important if using Fluid compute: Don't put this client in a
 * global variable. Always create a new client within each function when using
 * it.
 */
export async function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!url || !key) {
    console.warn(
      'Supabase credentials missing on server; returning no-op client.',
    )
    return createNoopClient()
  }

  const cookieStore = await cookies()

  return createServerClient(
    url,
    key,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            )
          } catch {
            // The "setAll" method was called from a Server Component.
            // This can be ignored if you have proxy refreshing
            // user sessions.
          }
        },
      },
    },
  )
}
