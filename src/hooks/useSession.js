import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase.js'

// undefined = still checking, null = logged out, otherwise the Supabase session.
export function useSession() {
  const [session, setSession] = useState(undefined)

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, current) => setSession(current))
    return () => data.subscription.unsubscribe()
  }, [])

  return session
}
